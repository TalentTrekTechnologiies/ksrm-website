import type { CSSProperties } from "react"
import type { StudentResult } from "@/lib/exam-results-api"

const exact: CSSProperties = { printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }
const th: CSSProperties = { padding: "10px 12px", textAlign: "left", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }
const td: CSSProperties = { padding: "10px 12px", fontSize: 14.5, borderTop: "1px solid #e5e7eb", verticalAlign: "top" }
const num: CSSProperties = { ...td, textAlign: "center", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }

/**
 * One student's result. The public page and the exam cell's check before
 * publishing use this same component, so what is checked is what is shown.
 */
export default function ResultSheet({ result: r }: { result: StudentResult }) {
  const marks = r.exam.showMarks
  const awaited = r.subjects.some((s) => s.awaited)
  const toClear = r.backlogs ? `${r.backlogs} subject${r.backlogs === 1 ? "" : "s"} to clear` : ""
  const outcome = [toClear, awaited ? "MOOC result awaited" : ""].filter(Boolean).join(", ") || "Passed all subjects in this examination"
  const numbers: [string, string][] = [
    ...((marks ? [["Internal", "Int"], ["External", "Ext"], ["Total", "Tot"]] : []) as [string, string][]),
    ["Grade", "Grade"],
    ["Points", "Pts"],
    ["Credits", "Cr"],
  ]
  const facts: [string, string][] = [
    ["Hall ticket number", r.student.htNo],
    ["Name", r.student.name],
    ["Branch", r.student.branch ?? "-"],
    ["Semester", `${r.exam.semester} (${r.exam.regulation})`],
  ]

  return (
    <article
      aria-label={`Result of ${r.student.htNo}`}
      style={{ background: "white", border: "1px solid #d9dbe6", borderRadius: 12, overflow: "hidden", color: "#1f2340" }}
    >
      {/* On a phone the code goes under the subject and the headings are short, so
          the grade is on the screen without sliding the table sideways. */}
      <style>{`
        .rs-phone { display: none; }
        @media screen and (max-width: 640px) {
          .rs-phone { display: inline; }
          .rs-wide { display: none !important; }
          .rs-table :is(th, td) { padding: 9px 4px !important; font-size: 13px !important; }
          .rs-table :is(th, td):nth-child(2) { padding-left: 14px !important; }
        }
      `}</style>
      <header style={{ background: "#2B3490", color: "white", padding: "18px 22px", ...exact }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>K.S.R.M. College of Engineering (Autonomous), Kadapa</div>
        <h2 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, fontFamily: "'Rajdhani', sans-serif" }}>{r.exam.title}</h2>
      </header>
      <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "12px 24px", margin: 0, padding: "18px 22px" }}>
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt style={{ fontSize: 12.5, color: "#5b6079" }}>{k}</dt>
            <dd style={{ margin: 0, fontSize: 16, fontWeight: 700, overflowWrap: "anywhere" }}>{v}</dd>
          </div>
        ))}
      </dl>
      {r.withheld && (
        <p role="status" style={{ margin: "0 22px 18px", padding: "14px 16px", background: "#fff7e0", border: "1px solid #D4A500", borderRadius: 8, fontSize: 15 }}>
          <b>This result is withheld.</b> Contact the examination section.
        </p>
      )}
      {r.subjects.length > 0 && (
        <>
          <div style={{ overflowX: "auto" }}>
            <table className="rs-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ background: "#eef0fb", color: "#2B3490", ...exact }}>
                <tr>
                  <th scope="col" className="rs-wide" style={th}>Code</th>
                  <th scope="col" style={th}>Subject</th>
                  {numbers.map(([full, short]) => (
                    <th key={full} scope="col" aria-label={full} style={{ ...th, textAlign: "center" }}>
                      <span className="rs-wide">{full}</span>
                      <span className="rs-phone">{short}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.subjects.map((s) => (
                  <tr key={s.code}>
                    <td className="rs-wide" style={{ ...td, whiteSpace: "nowrap" }}>{s.code}</td>
                    <td style={td}>
                      {s.title}
                      {s.mooc && (
                        <span style={{ display: "inline-block", whiteSpace: "nowrap", marginLeft: 8, fontSize: 11.5, fontWeight: 700, color: "#2B3490", border: "1px solid #2B3490", borderRadius: 4, padding: "1px 6px" }}>
                          MOOC
                        </span>
                      )}
                      <span className="rs-phone" style={{ color: "#5b6079", fontSize: 12 }}>
                        <br />
                        {s.code}
                      </span>
                    </td>
                    {marks && (
                      <>
                        <td style={num}>{s.internal ?? "-"}</td>
                        <td style={num}>{s.external ?? "-"}</td>
                        <td style={num}>{s.total ?? "-"}</td>
                      </>
                    )}
                    <td style={{ ...num, whiteSpace: "normal", overflowWrap: "anywhere", fontWeight: 700, color: s.pass || s.awaited ? "#1f2340" : "#b42318" }}>{s.grade}</td>
                    <td style={num}>{s.awaited ? "-" : s.points}</td>
                    <td style={num}>{s.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "10px 36px", padding: "16px 22px", borderTop: "2px solid #2B3490", fontSize: 16 }}>
            <span>SGPA <b style={{ fontSize: 20 }}>{r.sgpa ?? "-"}</b></span>
            {r.cgpa && <span>CGPA <b style={{ fontSize: 20 }}>{r.cgpa}</b></span>}
            <span style={{ fontWeight: 700, color: r.backlogs ? "#b42318" : awaited ? "#7a5c00" : "#12703f" }}>{outcome}</span>
          </div>
        </>
      )}
      {r.malpractice && marks && <p style={{ margin: "0 22px 12px", fontSize: 13 }}>MP: booked for malpractice.</p>}
      <footer style={{ padding: "0 22px 18px", fontSize: 13, color: "#5b6079", lineHeight: 1.6 }}>
        {r.exam.note && <p style={{ margin: "0 0 6px", color: "#1f2340" }}>{r.exam.note}</p>}
        This page is for information. The marks memo issued by the college is the official record.
      </footer>
    </article>
  )
}
