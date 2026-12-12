import type { Metadata } from "next"
import ResultLookup from "@/components/examinations/ResultLookup"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Exam Results",
  description:
    "Semester examination results of K.S.R.M. College of Engineering. View your result with your hall ticket number and date of birth.",
  path: "/examinations/results",
})

const link = { color: "#2B3490", fontWeight: 700 }

export default function ExamResultsPage() {
  return (
    <main style={{ background: "white" }}>
      <style>{`
        .results-wrap { max-width: 1000px; margin: 0 auto; padding: 48px 20px 72px; }
        .results-wrap :is(input, select, button):focus-visible { outline: 3px solid #D4A500; outline-offset: 2px; }
        @media print {
          @page { margin: 12mm; }
          html, body { background: white !important; }
          body * { visibility: hidden; }
          nav, header:not(article header), footer:not(article footer), .results-hero { display: none !important; }
          main, .results-wrap { padding: 0 !important; }
          .results-wrap article, .results-wrap article * { visibility: visible; }
          .results-wrap article { position: absolute; top: 0; left: 0; right: 0; border-radius: 0 !important; }
          .results-noprint { display: none !important; }
        }
      `}</style>
      <section className="results-hero" style={{ background: "#2B3490", color: "white", padding: "56px 0 40px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 20px" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, fontFamily: "'Rajdhani', sans-serif" }}>Exam Results</h1>
          <p style={{ margin: "8px 0 0", fontSize: 16, color: "rgba(255,255,255,0.9)" }}>
            Enter your hall ticket number and your date of birth as in the college records.
          </p>
        </div>
      </section>
      <div className="results-wrap">
        <ResultLookup />
        <p className="results-noprint" style={{ marginTop: 32, fontSize: 14.5, color: "#5b6079", lineHeight: 1.7 }}>
          Date of birth not accepted? Contact the <a href="/examinations/#contact" style={link}>examination section</a>. Results
          published before December 2026 are on the{" "}
          <a href="https://www.jemexam.com/ksrmresult/results_notifications.php" target="_blank" rel="noopener noreferrer" style={link}>
            earlier results site
          </a>
          .
        </p>
      </div>
    </main>
  )
}
