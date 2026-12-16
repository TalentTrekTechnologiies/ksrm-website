import CmsText from "@/components/CmsText"
import PageResources from "@/components/PageResources"
import RouteBreadcrumbs from "@/components/seo/RouteBreadcrumbs"
import { NIRF_DOC_BLOCK } from "@/lib/nirf-page-block"

/**
 * NIRF - a page of its own under IQAC in the menu, like NAAC and NBA.
 *
 * Files and whole folders are uploaded in Admin -> Documents -> Bulk / folder
 * upload -> "NIRF"; the wording is in Page Content -> NIRF.
 */
export default function NirfPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <RouteBreadcrumbs path="/nirf" />
      <style>{`
        .nirf-container { width: 100%; max-width: 1760px; margin: 0 auto; padding: 0 40px; }
        @media (max-width: 768px) { .nirf-container { padding: 0 20px; } }
        .nirf-hero {
          position: relative; background: #2B3490 url('/banners/accreditation.webp') center / cover;
          min-height: 320px; display: flex; align-items: flex-end; padding-bottom: 40px;
        }
        .nirf-hero::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(20,26,74,0.55) 0%, rgba(20,26,74,0.85) 100%);
        }
        .nirf-hero > * { position: relative; z-index: 2; }
        .nirf-hero h1 {
          font-family: 'Rajdhani', sans-serif; font-size: clamp(2.2rem, 4.5vw, 3.6rem);
          font-weight: 700; color: #fff; line-height: 1.08; margin: 0;
        }
        .nirf-hero p { color: rgba(255,255,255,0.85); font-size: 18px; line-height: 1.6; margin: 16px 0 0; }
        .nirf-intro { display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; }
        .nirf-intro img { width: 120px; height: auto; border-radius: 8px; background: #fff; }
        .nirf-intro p { color: #555; font-size: 15.5px; line-height: 1.8; margin: 0; max-width: 820px; flex: 1 1 320px; }
      `}</style>

      <section className="nirf-hero">
        <div className="nirf-container">
          <h1><CmsText section="iqac.nirf" slot="heading" /></h1>
          <p><CmsText section="iqac.nirf" slot="subheading" /></p>
        </div>
      </section>

      <section style={{ padding: "48px 0", background: "#f4f3ef" }}>
        <div className="nirf-container nirf-intro">
          {/* eslint-disable-next-line @next/next/no-img-element -- static asset */}
          <img src="/nirf.jpg" alt="NIRF" decoding="async" />
          <p><CmsText section="iqac.nirf" slot="intro" multiline /></p>
        </div>
      </section>

      <PageResources
        {...NIRF_DOC_BLOCK.rules}
        anchorId={NIRF_DOC_BLOCK.anchor}
        background="#ffffff"
        heading="NIRF Data and Reports"
        docsTitle="NIRF Data and Reports"
        emptyText="NIRF data and reports will be published here."
      />
    </main>
  )
}
