"use client"

import { useCallback, useEffect, useState } from "react"
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react"
import PermissionGate from "@/components/admin/cms/PermissionGate"
import {
  DangerButton,
  FormActions,
  PrimaryButton,
  PublishButton,
  SecondaryButton,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "@/components/admin/cms/CmsForm"
import { useCmsConfirm } from "@/components/admin/cms/CmsConfirmProvider"
import ResultSheet from "@/components/examinations/ResultSheet"
import { ApiError } from "@/lib/api-client"
import { getStoredAdmin, hasPermission } from "@/lib/auth"
import {
  checkResultFile,
  deleteResultDraft,
  downloadResultTemplate,
  getResultExams,
  getResultSample,
  getResultStudent,
  publishResult,
  uploadResultFile,
  withdrawResult,
  type CheckReport,
  type ResultExam,
  type ResultFields,
  type StudentResult,
} from "@/lib/exam-results-api"

/**
 * Semester results: fill the template, check it, save a draft, and have a
 * DIFFERENT person compare some students with the signed register and publish.
 * A published result is never edited: withdraw it, upload the corrected file,
 * publish again.
 */

const empty: ResultFields = {
  title: "",
  programme: "B.Tech",
  semester: "",
  regulation: "R23",
  examMonth: "",
  showMarks: true,
  sgpaRounding: "HALF_UP",
  note: "",
}
const card = "rounded-2xl border border-admin-border bg-white p-5"
const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) : ""
const say = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Try again.")

const badge: Record<ResultExam["status"], [string, string]> = {
  DRAFT: ["Draft, not visible to students", "bg-amber-100 text-amber-800"],
  PUBLISHED: ["Published", "bg-green-100 text-green-800"],
  WITHDRAWN: ["Withdrawn, not visible to students", "bg-red-100 text-red-800"],
}

function Report({ report: r }: { report: CheckReport }) {
  return (
    <div className="space-y-3 text-sm">
      {r.ok ? (
        <p role="status" className="flex items-center gap-2 font-semibold text-green-700">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          No problems: {r.students} students, {r.subjects} subjects, {r.marks} marks rows. {r.passedAll} passed everything.
        </p>
      ) : (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-800">
            Nothing was saved. {r.problems.length + r.moreProblems} problem(s) to correct in the file:
          </p>
          <ul className="mt-2 max-h-80 space-y-1 overflow-y-auto text-red-900">
            {r.problems.map((p, i) => (
              <li key={i}>
                <b>
                  {p.sheet}
                  {p.row > 0 ? `, row ${p.row}` : ""}:
                </b>{" "}
                {p.message}
              </li>
            ))}
          </ul>
          {r.moreProblems > 0 && <p className="mt-2 text-red-800">and {r.moreProblems} more.</p>}
        </div>
      )}
      {r.warnings.length > 0 && (
        <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          {r.warnings.map((w) => (
            <li key={w} className="flex gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              {w}
            </li>
          ))}
        </ul>
      )}
      {r.ok && (
        <div className="text-slate-700">
          <p className="font-semibold">
            Compare these dates of birth with the register. If day and month are swapped here, they are swapped in the file.
          </p>
          <ul className="mt-1">
            {r.sample.map((s) => (
              <li key={s.htNo}>
                <code>{s.htNo}</code> {s.name}: born <b>{s.dob}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function UploadForm({ replacing, onDone, onCancel }: { replacing: ResultExam | null; onDone: () => void; onCancel: () => void }) {
  const { notifySaved } = useCmsConfirm()
  const [f, setF] = useState<ResultFields>(
    replacing
      ? {
          title: replacing.title,
          programme: replacing.programme,
          semester: replacing.semester,
          regulation: replacing.regulation,
          examMonth: replacing.examMonth,
          showMarks: replacing.showMarks,
          sgpaRounding: replacing.sgpaRounding,
          note: replacing.note ?? "",
        }
      : empty,
  )
  const [file, setFile] = useState<File | null>(null)
  const [report, setReport] = useState<CheckReport | null>(null)
  const [busy, setBusy] = useState<"check" | "save" | null>(null)
  const [error, setError] = useState("")
  const set = (patch: Partial<ResultFields>) => {
    setF((x) => ({ ...x, ...patch }))
    // Another rounding is another check.
    if (patch.sgpaRounding) setReport(null)
  }
  const complete =
    f.title.trim().length >= 5 &&
    f.programme.trim().length >= 2 &&
    f.semester.trim().length >= 1 &&
    f.regulation.trim().length >= 2 &&
    f.examMonth.trim().length >= 4

  async function run(kind: "check" | "save") {
    if (!file) return
    setBusy(kind)
    setError("")
    try {
      if (kind === "check") {
        setReport(await checkResultFile(file, f.sgpaRounding))
      } else {
        const r = await uploadResultFile(file, f, replacing ? { id: replacing.id, version: replacing.version } : undefined)
        setReport(r.report)
        if (r.saved) {
          notifySaved("Saved as a draft. Now another person checks and publishes it.")
          onDone()
        }
      }
    } catch (e) {
      setError(say(e))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className={`${card} space-y-4`}>
      <h2 className="text-lg font-bold text-slate-800">{replacing ? `Corrected file for ${replacing.title}` : "Upload a result"}</h2>
      <TextField
        label="Title, as students see it"
        required
        value={f.title}
        onChange={(title) => set({ title })}
        maxLength={200}
        helperText="Like: B.Tech II-II (R23) Regular Examinations, Nov 2026"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <TextField label="Programme" required value={f.programme} onChange={(programme) => set({ programme })} maxLength={40} />
        <TextField label="Semester" required value={f.semester} onChange={(semester) => set({ semester })} maxLength={20} helperText="Like II-II" />
        <TextField label="Regulation" required value={f.regulation} onChange={(regulation) => set({ regulation })} maxLength={20} />
        <TextField label="Exam month" required value={f.examMonth} onChange={(examMonth) => set({ examMonth })} maxLength={40} helperText="Like Nov 2026" />
      </div>
      <SelectField
        label="SGPA rounding in the regulation"
        value={f.sgpaRounding}
        onChange={(v) => set({ sgpaRounding: v as ResultFields["sgpaRounding"] })}
        options={[
          { value: "HALF_UP", label: "Rounded to 2 decimals: 8.666 is 8.67 (R23)" },
          { value: "TRUNCATE", label: "Cut to 2 decimals: 8.666 is 8.66" },
        ]}
      />
      <ToggleField
        label="Show marks"
        description="Off: students see grades, points and credits only."
        checked={f.showMarks}
        onChange={(showMarks) => set({ showMarks })}
      />
      <TextAreaField label="Note under every result (optional)" value={f.note} onChange={(note) => set({ note })} maxLength={500} />
      <div>
        <label htmlFor="result-file" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Filled template (.xlsx)
        </label>
        <input
          id="result-file"
          type="file"
          accept=".xlsx"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null)
            setReport(null)
            setError("")
          }}
          className="block w-full text-sm"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      {report && <Report report={report} />}
      <FormActions>
        <SecondaryButton onClick={onCancel} disabled={!!busy}>
          Cancel
        </SecondaryButton>
        <SecondaryButton onClick={() => run("check")} disabled={!file || !!busy}>
          {busy === "check" ? "Checking..." : "Check the file"}
        </SecondaryButton>
        <PrimaryButton onClick={() => run("save")} disabled={!file || !complete || !report?.ok || !!busy} loading={busy === "save"}>
          Save as draft
        </PrimaryButton>
      </FormActions>
    </div>
  )
}

function PublishPanel({ exam, onDone, onCancel }: { exam: ResultExam; onDone: () => void; onCancel: () => void }) {
  const { confirm, notifySaved } = useCmsConfirm()
  const [students, setStudents] = useState<StudentResult[] | null>(null)
  const [checked, setChecked] = useState<string[]>([])
  const [extra, setExtra] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let live = true
    getResultSample(exam.id)
      .then((hts) => Promise.all(hts.map((h) => getResultStudent(exam.id, h))))
      .then((s) => live && setStudents(s))
      .catch((e) => live && setError(say(e)))
    return () => {
      live = false
    }
  }, [exam.id])

  async function addStudent() {
    setError("")
    try {
      const s = await getResultStudent(exam.id, extra.trim())
      setStudents((all) => (all?.some((x) => x.student.htNo === s.student.htNo) ? all : [s, ...(all ?? [])]))
      setExtra("")
    } catch (e) {
      setError(say(e))
    }
  }

  async function publish() {
    const yes = await confirm({
      title: "Publish this result?",
      message: `${exam.studentCount} students can see "${exam.title}" at once. You compared ${checked.length} of them with the signed register.`,
      confirmLabel: "Publish",
    })
    if (!yes) return
    setBusy(true)
    setError("")
    try {
      await publishResult(exam.id, exam.version, checked)
      notifySaved("Published. Students can see their results now.")
      onDone()
    } catch (e) {
      setError(say(e))
      setBusy(false)
    }
  }

  return (
    <div className={`${card} space-y-4`}>
      <h2 className="text-lg font-bold text-slate-800">Check and publish: {exam.title}</h2>
      <p className="text-sm text-slate-600">
        Compare every mark of at least 3 students with the <b>signed result register</b>, not with the Excel file. Tick each one
        that is the same. If anything differs, do not publish.
      </p>
      {exam.warnings.length > 0 && (
        <ul className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {exam.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-60">
          <TextField label="Check another student" value={extra} onChange={(v) => setExtra(v.toUpperCase())} maxLength={10} helperText="Hall ticket number" />
        </div>
        <SecondaryButton onClick={addStudent} disabled={extra.trim().length !== 10}>
          Show
        </SecondaryButton>
      </div>
      {error && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      {!students && !error && <Loader2 className="h-6 w-6 animate-spin text-admin-primary" />}
      {students?.map((s) => (
        <div key={s.student.htNo} className="space-y-2">
          <ResultSheet result={s} />
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={checked.includes(s.student.htNo)}
              onChange={(e) =>
                setChecked((c) => (e.target.checked ? [...c, s.student.htNo] : c.filter((x) => x !== s.student.htNo)))
              }
            />
            {s.student.htNo} is the same as the signed register
          </label>
        </div>
      ))}
      <FormActions>
        <SecondaryButton onClick={onCancel} disabled={busy}>
          Close
        </SecondaryButton>
        <PublishButton onClick={publish} disabled={checked.length < 3 || busy} loading={busy}>
          {checked.length < 3 ? `Publish (${checked.length} of 3 checked)` : "Publish"}
        </PublishButton>
      </FormActions>
    </div>
  )
}

type Open = { kind: "upload" | "publish" | "withdraw"; exam: ResultExam | null }

function Manager() {
  const { confirm, notifySaved } = useCmsConfirm()
  const admin = getStoredAdmin()
  const canUpload = hasPermission(admin, "exam_results.upload")
  const canPublish = hasPermission(admin, "exam_results.publish")
  const [exams, setExams] = useState<ResultExam[] | null>(null)
  const [error, setError] = useState("")
  const [open, setOpen] = useState<Open | null>(null)
  const [reason, setReason] = useState("")

  const refresh = useCallback(() => {
    getResultExams()
      .then(setExams)
      .catch((e) => setError(say(e)))
  }, [])
  useEffect(refresh, [refresh])

  const done = () => {
    setOpen(null)
    setReason("")
    setError("")
    refresh()
  }

  async function template() {
    try {
      const url = URL.createObjectURL(await downloadResultTemplate())
      const a = document.createElement("a")
      a.href = url
      a.download = "results-template.xlsx"
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (e) {
      setError(say(e))
    }
  }

  async function withdraw(x: ResultExam) {
    try {
      await withdrawResult(x.id, x.version, reason)
      notifySaved("Withdrawn. Students cannot see it any more.")
      done()
    } catch (e) {
      setError(say(e))
    }
  }

  async function remove(x: ResultExam) {
    const yes = await confirm({
      title: "Delete this draft?",
      message: `"${x.title}" was never published. The draft and its ${x.studentCount} students are removed.`,
      confirmLabel: "Delete",
      destructive: true,
    })
    if (!yes) return
    try {
      await deleteResultDraft(x.id, x.version)
      notifySaved("Draft deleted.")
      done()
    } catch (e) {
      setError(say(e))
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Exam Results</h1>
          <p className="text-sm text-slate-500">One person uploads, another person checks and publishes.</p>
        </div>
        {canUpload && !open && (
          <div className="flex flex-wrap gap-2">
            <SecondaryButton onClick={template}>Download the template</SecondaryButton>
            <PrimaryButton onClick={() => setOpen({ kind: "upload", exam: null })}>Upload a result</PrimaryButton>
          </div>
        )}
      </div>
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
      {open?.kind === "upload" && (
        <UploadForm key={open.exam?.id ?? "new"} replacing={open.exam} onDone={done} onCancel={() => setOpen(null)} />
      )}
      {open?.kind === "publish" && open.exam && <PublishPanel exam={open.exam} onDone={done} onCancel={() => setOpen(null)} />}
      {!exams && !error && <Loader2 className="h-6 w-6 animate-spin text-admin-primary" />}
      {exams?.length === 0 && !open && (
        <p className={`${card} text-sm text-slate-600`}>No results yet. Download the template, fill it, and upload it here.</p>
      )}
      {open?.kind !== "publish" &&
        exams?.map((x) => (
          <div key={x.id} className={`${card} space-y-2`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-base font-bold text-slate-800">{x.title}</p>
                <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge[x.status][1]}`}>
                  {badge[x.status][0]}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {x.status === "DRAFT" && canPublish && x.uploadedById !== admin?.id && (
                  <PrimaryButton onClick={() => setOpen({ kind: "publish", exam: x })}>Check and publish</PrimaryButton>
                )}
                {x.status !== "PUBLISHED" && canUpload && (
                  <SecondaryButton onClick={() => setOpen({ kind: "upload", exam: x })}>Upload corrected file</SecondaryButton>
                )}
                {x.status === "DRAFT" && !x.withdrawnAt && canUpload && (
                  <DangerButton onClick={() => remove(x)}>Delete draft</DangerButton>
                )}
                {x.status === "PUBLISHED" && canPublish && (
                  <DangerButton
                    onClick={() => {
                      setReason("")
                      setOpen({ kind: "withdraw", exam: x })
                    }}
                  >
                    Withdraw
                  </DangerButton>
                )}
              </div>
            </div>
            <p className="text-sm text-slate-600">
              {x.studentCount} students, {x.marksCount} marks rows. File {x.fileName}. Uploaded by {x.uploadedByName}, {when(x.uploadedAt)}.
              {x.publishedByName && ` Published by ${x.publishedByName}, ${when(x.publishedAt)}.`}
              {x.status === "WITHDRAWN" && ` Withdrawn by ${x.withdrawnByName}, ${when(x.withdrawnAt)}: ${x.withdrawnReason}`}
            </p>
            {x.status === "DRAFT" && x.uploadedById === admin?.id && (
              <p className="text-sm font-semibold text-amber-800">
                You uploaded this, so another person with the Exam Results role must publish it.
              </p>
            )}
            {open?.kind === "withdraw" && open.exam?.id === x.id && (
              <div className="space-y-3 border-t border-admin-border pt-3">
                <TextAreaField label="Why is it withdrawn?" required value={reason} onChange={setReason} maxLength={500} />
                <FormActions>
                  <SecondaryButton onClick={() => setOpen(null)}>Cancel</SecondaryButton>
                  <DangerButton onClick={() => withdraw(x)} disabled={reason.trim().length < 5}>
                    Withdraw now
                  </DangerButton>
                </FormActions>
              </div>
            )}
          </div>
        ))}
    </div>
  )
}

export default function ExamResultsManager() {
  return (
    <PermissionGate permission="exam_results.view">
      <Manager />
    </PermissionGate>
  )
}
