"use client"

import { useRef, useState } from "react"
import UploadDestinationHint from "@/components/admin/UploadDestinationHint"
import { describeDestination, destinationText, type UploadDraft } from "@/lib/upload-destinations"
import { AlertTriangle, CheckCircle2, FileText, Folder, FolderUp, Loader2, Trash2, UploadCloud, X } from "lucide-react"
import { SelectField, TextField } from "@/components/admin/cms/CmsForm"
import { ApiError } from "@/lib/api-client"
import { bulkUploadMedia } from "@/lib/media-api"
import {
  DOCUMENT_ACCEPT,
  MAX_FOLDER_LENGTH,
  fromDrop,
  fromInput,
  joinFolder,
  sortPicked,
  uploadBatches,
  type PickedFile,
} from "@/lib/folder-upload"
import {
  bulkCreateDownloads,
  DownloadCategory,
  PAGE_SECTIONS,
} from "@/lib/downloads-api"

/**
 * Publishes a batch of documents in one pass.
 *
 * Adding documents one at a time is fine for a prospectus; it is not fine for
 * a semester's results, where the same category/page/group is retyped for
 * every one of forty PDFs. Here the shared settings are filled once, the files
 * are dropped together, and titles are derived from the filenames so the only
 * per-file work is correcting the ones that read badly.
 *
 * Files or a whole folder: a folder is published with its subfolders, and the
 * public page shows it as folders that open (see lib/folder-upload).
 *
 * Two steps behind the scenes: the files go to the Media Library first (so
 * they get the same dedup, validation and Replace support as any other asset),
 * then one call creates the Document rows pointing at them.
 *
 * Used by DownloadsManager and by the Examinations manager's Results tab.
 */

const CATEGORY_OPTIONS: { value: DownloadCategory; label: string }[] = [
  { value: "SYLLABUS", label: "Syllabus" },
  { value: "QUESTION_PAPER", label: "Question Papers" },
  { value: "BROCHURE", label: "Brochures" },
  { value: "AFFIDAVIT", label: "Affidavits" },
  { value: "FORM", label: "Forms" },
  { value: "OTHER", label: "Other" },
]

/** "B.Tech-I-Sem-R20_Results.pdf" -> "B.Tech I Sem R20 Results" */
export function titleFromFilename(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "")
  return base
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

interface Row extends PickedFile {
  title: string
}

/** The API's limit on one publish. */
const MAX_PER_PUBLISH = 200

/** "a.pdf, b.pdf and 12 more" */
function nameList(names: string[]): string {
  return names.length > 8 ? `${names.slice(0, 8).join(", ")} and ${names.length - 8} more` : names.join(", ")
}

export default function BulkDocumentUpload({
  defaultCategory = "OTHER",
  defaultPageSection = "",
  pageSectionOptions,
  pageSectionLabel = "Show on page",
  pageSectionHelper,
  departmentId,
  onDone,
  onCancel,
}: {
  defaultCategory?: DownloadCategory
  defaultPageSection?: string
  /** Wording for the section picker. "Show on page" is right on the general
   *  Documents screen; a module that only routes within ONE page (Exam
   *  Notifications) needs to ask which list, not which page. */
  pageSectionLabel?: string
  pageSectionHelper?: string
  /** Restricts the page dropdown - the Examinations tab offers only its own sections. */
  pageSectionOptions?: { value: string; label: string }[]
  departmentId?: number
  /** `where` says where the batch landed on the site, for the success message. */
  onDone: (count: number, where?: string) => void
  onCancel: () => void
}) {
  const [rows, setRows] = useState<Row[]>([])
  const [category, setCategory] = useState<DownloadCategory>(defaultCategory)
  const [pageSection, setPageSection] = useState(defaultPageSection)
  const [groupLabel, setGroupLabel] = useState("")
  const [folderPath, setFolderPath] = useState("")
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState<"idle" | "uploading" | "publishing">("idle")
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)

  const sections = pageSectionOptions ?? PAGE_SECTIONS
  /** The folder a row is published in: the one typed above, then its own. */
  const folderOf = (row: PickedFile) => joinFolder(folderPath, row.folder)
  const folderCount = new Set(rows.map(folderOf).filter(Boolean)).size
  // One draft per file (titles can send files to different Examinations
  // blocks); before any file is added, one blank draft so the page shows. A
  // folder is named by its top level, not once per subfolder.
  const draftOf = (row: { title: string; folder: string }): UploadDraft => ({
    pageSection,
    category,
    title: row.title,
    groupLabel,
    folderPath: joinFolder(folderPath, row.folder.split("/")[0]) || null,
  })
  const drafts = (rows.length ? rows : [{ title: "", folder: "" }]).map(draftOf)

  function addFiles(picked: PickedFile[]) {
    const { accepted, refused } = sortPicked(picked)
    setRows((prev) => {
      // Re-dropping the same file should not queue it twice - but the same
      // name in two folders is two files.
      const keyOf = (r: PickedFile) => `${r.folder}/${r.file.name}:${r.file.size}`
      const seen = new Set(prev.map(keyOf))
      const fresh = accepted
        .filter((r) => !seen.has(keyOf(r)))
        .map((r) => ({ ...r, title: titleFromFilename(r.file.name) }))
      return [...prev, ...fresh]
    })
    setError(null)
    setNotice(
      refused.length > 0
        ? `${refused.length} file${refused.length === 1 ? " was" : "s were"} left out - only PDF, Word (doc, docx), Excel (xlsx) and PowerPoint (pptx) files that are not empty can be published here: ${nameList(refused)}`
        : null,
    )
  }

  async function handlePublish() {
    if (rows.length === 0) return
    const tooLong = rows.map(folderOf).find((f) => f.length > MAX_FOLDER_LENGTH)
    if (tooLong) {
      setError(`This folder path is too long (${MAX_FOLDER_LENGTH} characters at most) - shorten a folder name: ${tooLong}`)
      return
    }
    setBusy(true)
    setError(null)
    setNotice(null)
    const failed: { row: Row; reason: string }[] = []
    const reasonOf = (err: unknown) => (err instanceof Error ? err.message : "could not be uploaded")
    try {
      // 1. Files into the Media Library, as many requests as the server's
      //    limit needs. Results come back in the order sent, and are matched
      //    by place: a folder can hold "1.pdf" in every subfolder.
      setStage("uploading")
      setProgress(0)
      const total = rows.reduce((sum, r) => sum + r.file.size, 0)
      const uploaded: { row: Row; mediaId: number }[] = []
      let sent = 0
      let stopped: string | null = null
      for (const batch of uploadBatches(rows)) {
        if (stopped) {
          for (const row of batch) failed.push({ row, reason: stopped })
          continue
        }
        const size = batch.reduce((sum, r) => sum + r.file.size, 0)
        try {
          const { results } = await bulkUploadMedia(
            batch.map((r) => r.file),
            { category: "document" },
            (p) => setProgress(Math.round(((sent + (size * p) / 100) / total) * 100)),
          )
          batch.forEach((row, i) => {
            const r = results[i]
            if (r?.success && r.media) uploaded.push({ row, mediaId: r.media.id })
            else failed.push({ row, reason: r?.error ?? "could not be uploaded" })
          })
        } catch (err) {
          for (const row of batch) failed.push({ row, reason: reasonOf(err) })
          // Signed out, not allowed, or offline: the rest would fail the same way.
          if (err instanceof ApiError && [0, 401, 403].includes(err.statusCode)) stopped = err.message
        }
        sent += size
      }

      // 2. One Document per file, a publish per folder. Only the media id is
      //    sent: processing is asynchronous, so a fresh upload has no URL yet
      //    and the server resolves the id to the canonical one. Each publish
      //    goes above the last, so they run last-first to keep the order.
      setStage("publishing")
      const byFolder = new Map<string, typeof uploaded>()
      for (const u of uploaded) byFolder.set(folderOf(u.row), [...(byFolder.get(folderOf(u.row)) ?? []), u])
      const publishes = [...byFolder].flatMap(([folder, files]) =>
        Array.from({ length: Math.ceil(files.length / MAX_PER_PUBLISH) }, (_, i) => ({
          folder,
          files: files.slice(i * MAX_PER_PUBLISH, (i + 1) * MAX_PER_PUBLISH),
        })),
      )
      const published: Row[] = []
      for (const { folder, files } of publishes.reverse()) {
        try {
          await bulkCreateDownloads({
            items: files.map(({ row, mediaId }) => ({
              title: row.title.trim() || titleFromFilename(row.file.name),
              mediaId,
            })),
            category,
            pageSection: pageSection || undefined,
            groupLabel: groupLabel.trim() || undefined,
            folderPath: folder || undefined,
            departmentId,
            isActive: true,
          })
          published.push(...files.map((f) => f.row))
        } catch (err) {
          for (const { row } of files) failed.push({ row, reason: reasonOf(err) })
        }
      }

      if (failed.length > 0) {
        // What failed stays in the list, so Publish tries only those again.
        const reasons = [...new Set(failed.map((f) => f.reason))].slice(0, 3).join(" ")
        setError(
          `${published.length > 0 ? `Published ${published.length}. ` : ""}${failed.length} not published and still listed below: ${nameList(
            failed.map((f) => joinFolder(f.row.folder, f.row.file.name)),
          )}. ${reasons}`,
        )
        setRows(failed.map((f) => f.row))
        return
      }

      onDone(
        published.length,
        [...new Set(published.map((r) => destinationText(describeDestination(draftOf(r)))))].join("; "),
      )
    } finally {
      setBusy(false)
      setStage("idle")
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border border-admin-border bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800">Upload many documents at once</p>
          <p className="text-xs text-slate-500">
            Set where they go once, drop the files, and publish them together.
          </p>
        </div>
        <button type="button" onClick={onCancel} aria-label="Close" className="rounded-lg p-1 hover:bg-admin-bg">
          <X className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      {/* Shared settings - filled once, applied to every file. */}
      <div className="grid gap-3 sm:grid-cols-3">
        <SelectField
          label="Category"
          value={category}
          onChange={(v) => setCategory(v as DownloadCategory)}
          options={CATEGORY_OPTIONS}
          required
        />
        <SelectField
          label={pageSectionLabel}
          value={pageSection}
          onChange={setPageSection}
          options={[{ value: "", label: "Not tied to a page" }, ...sections]}
          helperText={pageSectionHelper}
        />
        <TextField
          label="Group heading (optional)"
          value={groupLabel}
          onChange={setGroupLabel}
          placeholder="AY 2025-26"
        />
        <div className="sm:col-span-3">
          <TextField
            label="Put inside folder (optional)"
            value={folderPath}
            onChange={setFolderPath}
            placeholder="NIRF 2026 or AQAR/2023-24/Criterion1"
            helperText="Use / between folder names. When you choose a folder below, its own name and subfolders are kept - leave this blank unless they belong inside another folder."
          />
        </div>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (busy) return
          fromDrop(e.dataTransfer).then(addFiles, () =>
            setError("That folder could not be read. Use the Choose a folder button instead."),
          )
        }}
        className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
          dragging ? "border-admin-primary bg-admin-primary/5" : "border-admin-border"
        }`}
      >
        <UploadCloud className="mb-2 h-7 w-7 text-slate-400" />
        <p className="text-sm font-medium text-slate-700">Drop files or a folder here, or choose</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="flex items-center gap-1.5 rounded-lg border border-admin-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-admin-bg disabled:opacity-50"
          >
            <FileText className="h-4 w-4" /> Choose files
          </button>
          <button
            type="button"
            onClick={() => folderInputRef.current?.click()}
            disabled={busy}
            className="flex items-center gap-1.5 rounded-lg border border-admin-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-admin-bg disabled:opacity-50"
          >
            <FolderUp className="h-4 w-4" /> Choose a folder
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          PDF, Word, Excel and PowerPoint. A folder is published with its subfolders, as folders visitors can open.
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={DOCUMENT_ACCEPT}
          aria-label="Choose files"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(fromInput(e.target.files))
            e.target.value = ""
          }}
        />
        <input
          ref={folderInputRef}
          type="file"
          multiple
          // Not in React's types; every current browser on a computer has it.
          {...{ webkitdirectory: "" }}
          aria-label="Choose a folder"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(fromInput(e.target.files))
            e.target.value = ""
          }}
        />
      </div>

      {notice && (
        <p className="flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm text-amber-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {notice}
        </p>
      )}

      {rows.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {rows.length} file{rows.length === 1 ? "" : "s"} ready
              {folderCount > 0 && ` in ${folderCount} folder${folderCount === 1 ? "" : "s"}`}
            </p>
            <button
              type="button"
              onClick={() => setRows([])}
              disabled={busy}
              className="text-xs font-medium text-slate-500 hover:text-red-600 disabled:opacity-50"
            >
              Clear all
            </button>
          </div>
          {/* Titles come from the filenames; fix the ones that read badly. */}
          <div className="max-h-72 overflow-auto rounded-xl border border-admin-border">
            {rows.map((row, i) => (
              <div
                key={`${row.folder}/${row.file.name}:${row.file.size}`}
                className={`flex items-center gap-2 px-3 py-2 ${i > 0 ? "border-t border-admin-border" : ""}`}
              >
                <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  value={row.title}
                  onChange={(e) =>
                    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, title: e.target.value } : r)))
                  }
                  disabled={busy}
                  aria-label={`Title for ${row.file.name}`}
                  className="min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm text-slate-800 hover:border-admin-border focus:border-admin-primary focus:outline-none disabled:opacity-60"
                />
                <span
                  className="hidden max-w-[45%] shrink-0 items-center gap-1 text-[11px] text-slate-400 sm:flex"
                  title={joinFolder(row.folder, row.file.name)}
                >
                  {row.folder && <Folder className="h-3 w-3 shrink-0 text-amber-500" />}
                  <span className="truncate">{row.folder || row.file.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))}
                  disabled={busy}
                  aria-label={`Remove ${row.file.name}`}
                  className="shrink-0 rounded p-1 text-slate-400 hover:text-red-600 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <UploadDestinationHint drafts={drafts} />

      {busy && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {stage === "uploading" ? `Uploading files… ${progress}%` : "Publishing documents…"}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-admin-bg">
            <div
              className="h-full rounded-full bg-admin-primary transition-all"
              style={{ width: stage === "uploading" ? `${progress}%` : "100%" }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="rounded-xl border border-admin-border px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-admin-bg disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handlePublish}
          disabled={busy || rows.length === 0}
          className="flex items-center gap-1.5 rounded-xl bg-admin-primary px-3.5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          <CheckCircle2 className="h-4 w-4" />
          {busy ? "Working…" : `Publish ${rows.length || ""} document${rows.length === 1 ? "" : "s"}`}
        </button>
      </div>
    </div>
  )
}
