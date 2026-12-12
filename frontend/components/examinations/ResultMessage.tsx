import type { StudentResult } from "@/lib/exam-results-api"

/**
 * What to say above the marks. Null when there is nothing to say yet (withheld, or
 * a MOOC still awaited). A malpractice case may be debarred, so that student is
 * never told to write the supplementary.
 */
export function outcomeOf(r: StudentResult): "passed" | "toClear" | "contact" | null {
  if (r.malpractice) return "contact"
  if (r.withheld || r.backlogs === null || r.subjects.length === 0) return null
  if (r.backlogs > 0) return "toClear"
  return r.subjects.some((s) => s.awaited) ? null : "passed"
}

/** A word to the student above the marks. Only on the student's own page, never on the printed copy. */
export default function ResultMessage({ result: r }: { result: StudentResult }) {
  const outcome = outcomeOf(r)
  if (!outcome) return null
  if (outcome === "contact") {
    return (
      <p role="status" className="results-noprint" style={{ margin: "0 0 18px", padding: "16px 22px", borderRadius: 12, fontSize: 16, lineHeight: 1.6, color: "#1f2340", background: "#fff7e0", border: "1px solid #D4A500" }}>
        Contact the examination section about this result.
      </p>
    )
  }
  const passed = outcome === "passed"
  const top = passed && r.sgpa !== null && Number(r.sgpa) >= 9
  const n = r.backlogs ?? 0
  return (
    <div
      role="status"
      className="results-noprint"
      style={{
        marginBottom: 18,
        padding: "20px 22px",
        borderRadius: 12,
        color: passed ? "#12472c" : "#1f2340",
        background: passed ? "#e9f7ef" : "#eef0fb",
        border: `1px solid ${passed ? "#7cc79b" : "#b9bdd3"}`,
      }}
    >
      <p style={{ margin: 0, fontSize: "clamp(1.4rem, 5vw, 2rem)", fontWeight: 800, fontFamily: "'Rajdhani', sans-serif", lineHeight: 1.2, overflowWrap: "anywhere" }}>
        {passed ? `Congratulations, ${r.student.name}!` : "Better luck next time"}
      </p>
      <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.6 }}>
        {passed
          ? top
            ? `Outstanding work: an SGPA of ${r.sgpa}. You passed every subject in this examination.`
            : "You passed every subject in this examination. Well done."
          : `You have ${n} subject${n === 1 ? "" : "s"} to clear. You can write ${n === 1 ? "it" : "them"} again in the supplementary examination. Talk to your teachers and start preparing early.`}
      </p>
    </div>
  )
}
