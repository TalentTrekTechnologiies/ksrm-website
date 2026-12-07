import { API_BASE } from "./api-base"
import { ApiError, apiDelete, apiGet, apiPost } from "./api-client"
import { getToken } from "./auth"

export interface PublishedExam {
  id: number
  title: string
  programme: string
  semester: string
  regulation: string
  examMonth: string
  publishedAt: string
}

export interface ResultSubject {
  code: string
  title: string
  internal: number | null
  external: number | "AB" | "MP" | null
  total: number | null
  grade: string
  points: number
  credits: number
  pass: boolean
  mooc: boolean
  awaited: boolean
}

export interface StudentResult {
  exam: {
    id: number
    title: string
    programme: string
    semester: string
    regulation: string
    examMonth: string
    showMarks: boolean
    note: string | null
    publishedAt: string | null
  }
  student: { htNo: string; name: string; branch: string | null }
  withheld: boolean
  subjects: ResultSubject[]
  /** Text, so 8.40 stays 8.40. */
  sgpa: string | null
  cgpa: string | null
  backlogs: number | null
  /** A subject booked for malpractice: the college decides what comes next, not this page. */
  malpractice: boolean
}

export interface ResultExam extends Omit<PublishedExam, "publishedAt"> {
  status: "DRAFT" | "PUBLISHED" | "WITHDRAWN"
  showMarks: boolean
  sgpaRounding: "HALF_UP" | "TRUNCATE"
  note: string | null
  fileName: string
  studentCount: number
  marksCount: number
  warnings: string[]
  uploadedById: number
  uploadedByName: string
  uploadedAt: string
  publishedByName: string | null
  publishedAt: string | null
  withdrawnByName: string | null
  withdrawnAt: string | null
  withdrawnReason: string | null
  version: number
}

export interface CheckReport {
  ok: boolean
  students: number
  marks: number
  subjects: number
  passedAll: number
  problems: { sheet: string; row: number; message: string }[]
  moreProblems: number
  warnings: string[]
  sample: { htNo: string; name: string; dob: string; sgpa: number | null; subjects: number }[]
}

export interface ResultFields {
  title: string
  programme: string
  semester: string
  regulation: string
  examMonth: string
  showMarks: boolean
  sgpaRounding: "HALF_UP" | "TRUNCATE"
  note: string
}

// ---- public --------------------------------------------------------------

export const getPublishedExams = () => apiGet<PublishedExam[]>("/exam-results")

export const lookupResult = (examId: number, htNo: string, dob: string) =>
  apiPost<StudentResult>(`/exam-results/${examId}/lookup`, { htNo, dob })

// ---- exam cell -------------------------------------------------------------

export const getResultExams = () => apiGet<ResultExam[]>("/exam-results/admin")
export const getResultSample = (id: number) => apiGet<string[]>(`/exam-results/admin/${id}/sample`)
export const getResultStudent = (id: number, htNo: string) =>
  apiGet<StudentResult>(`/exam-results/admin/${id}/students/${encodeURIComponent(htNo)}`)
export const publishResult = (id: number, version: number, checkedHtNos: string[]) =>
  apiPost<ResultExam>(`/exam-results/admin/${id}/publish`, { version, checkedHtNos })
export const withdrawResult = (id: number, version: number, reason: string) =>
  apiPost<ResultExam>(`/exam-results/admin/${id}/withdraw`, { version, reason })
export const deleteResultDraft = (id: number, version: number) =>
  apiDelete<{ deleted: boolean }>(`/exam-results/admin/${id}?version=${version}`)

/** apiFetch always sends JSON; a file needs the browser's own multipart header. */
async function send(path: string, init: RequestInit): Promise<Response> {
  const token = getToken()
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    const message = Array.isArray(body?.message) ? body.message.join(", ") : body?.message
    throw new ApiError(
      res.status === 413 ? "The file is larger than 10 MB." : message || "The request failed. Try again.",
      res.status,
    )
  }
  return res
}

export async function downloadResultTemplate(): Promise<Blob> {
  return (await send("/exam-results/admin/template", { method: "GET" })).blob()
}

export async function checkResultFile(file: File, sgpaRounding: ResultFields["sgpaRounding"]): Promise<CheckReport> {
  const form = new FormData()
  form.append("sgpaRounding", sgpaRounding)
  form.append("file", file)
  return (await send("/exam-results/admin/check", { method: "POST", body: form })).json()
}

export async function uploadResultFile(
  file: File,
  fields: ResultFields,
  replace?: { id: number; version: number },
): Promise<{ saved: boolean; report: CheckReport; exam: ResultExam | null }> {
  const form = new FormData()
  Object.entries(fields).forEach(([k, v]) => form.append(k, String(v)))
  form.append("file", file)
  const path = replace ? `/exam-results/admin/${replace.id}/replace?version=${replace.version}` : "/exam-results/admin"
  return (await send(path, { method: "POST", body: form })).json()
}
