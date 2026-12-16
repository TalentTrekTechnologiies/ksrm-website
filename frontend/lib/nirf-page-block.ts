import type { PageDocBlock } from "@/lib/page-doc-rules"

/**
 * The documents on the NIRF page: what is uploaded to it, and the NIRF files
 * already filed under Accreditation (2025 and 2026), which stay on that page
 * too. Shared by the page and the admin, so both list the same documents.
 *
 * The section sits under "iqac" so whoever manages IQAC manages this page,
 * with no new permission to grant.
 */
export const NIRF_DOC_BLOCK: PageDocBlock = {
  id: "nirf",
  title: "NIRF",
  anchor: "documents",
  rules: {
    section: "iqac.nirf",
    fallbackSections: ["accreditation"],
    fallbackGroupPattern: "nirf",
    fallbackTitlePattern: "nirf",
  },
}
