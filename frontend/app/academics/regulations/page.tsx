// The regulations are on one page with the syllabi now (December 2026). This address stays
// for old links and search results, and sends the visitor on.
export default function RegulationsMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/academics/syllabus/" />
      <meta name="robots" content="noindex" />
      <p style={{ padding: "48px 20px", textAlign: "center" }}>
        This page has moved to <a href="/academics/syllabus/">Regulations and Syllabi</a>.
      </p>
    </>
  )
}
