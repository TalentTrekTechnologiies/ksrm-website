/**
 * Picking files and whole folders for upload.
 *
 * A folder keeps its shape: "NIRF 2026/Data/Faculty.pdf" is published as
 * "Faculty" inside the folder "NIRF 2026/Data" (Download.folderPath), which
 * the public pages draw as folders that open.
 */

export interface PickedFile {
  file: File
  /** Folder the file sits in, "/"-separated; "" for a file picked on its own. */
  folder: string
}

/** What the server takes as a document, and the type it expects for each. */
const DOCUMENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
}

export const DOCUMENT_ACCEPT = Object.keys(DOCUMENT_TYPES).map((ext) => `.${ext}`).join(",")

/** The server's own limits: MEDIA_BULK_MAX_FILES, and Nginx's 200 MB a request. */
const MAX_FILES_PER_REQUEST = 20
const MAX_BYTES_PER_REQUEST = 150 * 1024 * 1024
/** Download.folderPath. */
export const MAX_FOLDER_LENGTH = 240

/** Files a computer adds by itself; left out without a word. */
const isClutter = (name: string) => /^(\.|~\$)/.test(name) || /^(thumbs\.db|desktop\.ini)$/i.test(name)

/** Clean folder names joined with "/"; what the API accepts as a folderPath. */
export function joinFolder(...parts: string[]): string {
  return parts
    .join("/")
    .split(/[\\/]+/)
    .map((name) => name.replace(/\s+/g, " ").trim())
    .filter((name) => name && name !== "." && name !== "..")
    .join("/")
}

/**
 * Splits a pick into what can be uploaded and the names of what cannot.
 *
 * The type is set from the extension when the browser gives none or another:
 * a computer without Word reports a .docx with no type, and the server
 * refuses a document whose type does not match its name.
 */
export function sortPicked(picked: PickedFile[]): { accepted: PickedFile[]; refused: string[] } {
  const accepted: PickedFile[] = []
  const refused: string[] = []
  for (const { file, folder } of picked) {
    if (isClutter(file.name)) continue
    const type = DOCUMENT_TYPES[file.name.split(".").pop()?.toLowerCase() ?? ""]
    if (!type || file.size === 0) {
      refused.push(joinFolder(folder, file.name))
      continue
    }
    accepted.push({
      file: file.type === type ? file : new File([file], file.name, { type, lastModified: file.lastModified }),
      folder,
    })
  }
  return { accepted, refused }
}

/** From a file input; a folder input gives each file its path inside the folder. */
export function fromInput(files: FileList): PickedFile[] {
  return Array.from(files).map((file) => ({
    file,
    folder: joinFolder(file.webkitRelativePath.split("/").slice(0, -1).join("/")),
  }))
}

async function readEntry(entry: FileSystemEntry, folder: string): Promise<PickedFile[]> {
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) => (entry as FileSystemFileEntry).file(resolve, reject))
    return [{ file, folder }]
  }
  const reader = (entry as FileSystemDirectoryEntry).createReader()
  const inside: PickedFile[] = []
  // A folder is handed over a hundred entries at a time, until an empty list.
  for (;;) {
    const entries = await new Promise<FileSystemEntry[]>((resolve, reject) => reader.readEntries(resolve, reject))
    if (entries.length === 0) return inside
    for (const child of entries) inside.push(...(await readEntry(child, joinFolder(folder, entry.name))))
  }
}

/** From a drop of files, folders, or both. */
export async function fromDrop(data: DataTransfer): Promise<PickedFile[]> {
  // Taken before any await: the browser empties the drop once the event ends.
  const entries = Array.from(data.items).map((item) => item.webkitGetAsEntry?.() ?? null)
  const plain = Array.from(data.files)
  if (!entries.some(Boolean)) return plain.map((file) => ({ file, folder: "" }))
  const picked: PickedFile[] = []
  for (const entry of entries) if (entry) picked.push(...(await readEntry(entry, "")))
  return picked
}

/** Requests the server will take: at most 20 files and 150 MB each. */
export function uploadBatches<T extends { file: File }>(rows: T[]): T[][] {
  const batches: T[][] = []
  let bytes = 0
  for (const row of rows) {
    const last = batches[batches.length - 1]
    if (!last || last.length >= MAX_FILES_PER_REQUEST || bytes + row.file.size > MAX_BYTES_PER_REQUEST) {
      batches.push([row])
      bytes = row.file.size
    } else {
      last.push(row)
      bytes += row.file.size
    }
  }
  return batches
}
