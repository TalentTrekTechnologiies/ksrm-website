"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react"
import Fireworks from "./Fireworks"
import ResultMessage, { outcomeOf } from "./ResultMessage"
import ResultSheet from "./ResultSheet"
import { ApiError } from "@/lib/api-client"
import { getPublishedExams, lookupResult, type PublishedExam, type StudentResult } from "@/lib/exam-results-api"

const input: CSSProperties = { width: "100%", padding: "12px 14px", fontSize: 16, border: "1px solid #b9bdd3", borderRadius: 8, background: "white", color: "#1f2340" }
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const two = (n: number) => String(n).padStart(2, "0")

const label: CSSProperties = { display: "block", fontSize: 14.5, fontWeight: 700, color: "#2B3490", marginBottom: 6 }
const button: CSSProperties = { padding: "12px 24px", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer" }

/** A student's own result, with the hall ticket number and the date of birth. Nothing is kept in the browser. */
export default function ResultLookup() {
  const [exams, setExams] = useState<PublishedExam[] | null>(null)
  const [listError, setListError] = useState(false)
  const [examId, setExamId] = useState("")
  const [htNo, setHtNo] = useState("")
  // Three boxes with the month in words. A browser's own date box shows the month
  // first on many phones, and a student who types the day first gets no result.
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<StudentResult | null>(null)
  const sheet = useRef<HTMLDivElement>(null)

  const load = useCallback(() => {
    getPublishedExams()
      .then((list) => {
        setListError(false)
        setExams(list)
        if (list.length === 1) setExamId(String(list[0].id))
      })
      .catch(() => setListError(true))
  }, [])
  useEffect(load, [load])
  useEffect(() => {
    if (result) sheet.current?.focus()
  }, [result])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    setError("")
    setResult(null)
    const ht = htNo.trim().toUpperCase()
    if (!examId) return setError("Choose the examination.")
    if (!/^[0-9]{2}[A-Z0-9]{8}$/.test(ht)) return setError("Enter the hall ticket number, 10 characters like 23XX1A0501.")
    if (!day || !month || !/^(19|20)\d\d$/.test(year)) return setError("Enter your date of birth: day, month and four-digit year.")
    const born = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
    if (born.getUTCDate() !== Number(day)) return setError(`${MONTHS[Number(month) - 1]} ${year} has no day ${day}.`)
    setBusy(true)
    try {
      setResult(await lookupResult(Number(examId), ht, `${year}-${month}-${day}`))
    } catch (err) {
      setError(err instanceof ApiError && err.statusCode < 500 ? err.message : "The site is busy. Wait a minute and try again.")
    } finally {
      setBusy(false)
    }
  }

  /** On a shared computer, the next person must not find the last result. */
  function clear() {
    setResult(null)
    setHtNo("")
    setDay("")
    setMonth("")
    setYear("")
    setError("")
  }

  if (listError) {
    return (
      <p role="alert" style={{ fontSize: 16 }}>
        The results could not be loaded.{" "}
        <button type="button" onClick={load} style={{ color: "#2B3490", fontWeight: 700, textDecoration: "underline", background: "none", border: 0, cursor: "pointer", fontSize: 16 }}>
          Try again
        </button>
      </p>
    )
  }
  if (!exams) return <p style={{ fontSize: 16 }}>Loading results...</p>
  if (exams.length === 0) return <p style={{ fontSize: 16 }}>No results are published here right now.</p>

  return (
    <>
      <form onSubmit={submit} noValidate className="results-noprint" style={{ background: "#f4f3ef", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, display: "grid", gap: 18 }}>
        <div>
          <label htmlFor="r-exam" style={label}>Examination</label>
          <select
            id="r-exam"
            value={examId}
            onChange={(e) => {
              setExamId(e.target.value)
              setResult(null)
            }}
            style={input}
          >
            <option value="">Choose the examination</option>
            {exams.map((x) => (
              <option key={x.id} value={x.id}>{x.title}</option>
            ))}
          </select>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 18 }}>
          <div>
            <label htmlFor="r-ht" style={label}>Hall ticket number</label>
            <input id="r-ht" value={htNo} onChange={(e) => setHtNo(e.target.value.toUpperCase())} maxLength={10} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="23XX1A0501" style={input} />
          </div>
          <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
            <legend style={{ ...label, padding: 0 }}>Date of birth</legend>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 4fr) minmax(0, 6fr) minmax(0, 5fr)", gap: 8 }}>
              <select aria-label="Day" value={day} onChange={(e) => setDay(e.target.value)} style={{ ...input, padding: "12px 8px" }}>
                <option value="">Day</option>
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i} value={two(i + 1)}>{i + 1}</option>
                ))}
              </select>
              <select aria-label="Month" value={month} onChange={(e) => setMonth(e.target.value)} style={{ ...input, padding: "12px 8px" }}>
                <option value="">Month</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={two(i + 1)}>{m}</option>
                ))}
              </select>
              <input aria-label="Year" value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={4} autoComplete="off" placeholder="Year" style={{ ...input, padding: "12px 10px" }} />
            </div>
          </fieldset>
        </div>
        {error && <p role="alert" style={{ margin: 0, color: "#b42318", fontSize: 15, fontWeight: 600 }}>{error}</p>}
        <div>
          <button type="submit" disabled={busy} style={{ ...button, background: "#D4A500", color: "#1a1d4d", padding: "14px 32px", fontSize: 16, border: 0, opacity: busy ? 0.7 : 1 }}>
            {busy ? "Please wait..." : "View result"}
          </button>
        </div>
      </form>
      {result && (
        <div ref={sheet} tabIndex={-1} style={{ marginTop: 28, outline: "none", scrollMarginTop: 80 }}>
          {outcomeOf(result) === "passed" && <Fireworks />}
          <ResultMessage result={result} />
          <ResultSheet result={result} />
          <div className="results-noprint" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
            <button type="button" onClick={() => window.print()} style={{ ...button, background: "#2B3490", color: "white", border: "2px solid #2B3490" }}>Print</button>
            <button type="button" onClick={clear} style={{ ...button, background: "white", color: "#2B3490", border: "2px solid #2B3490" }}>Clear</button>
          </div>
        </div>
      )}
    </>
  )
}
