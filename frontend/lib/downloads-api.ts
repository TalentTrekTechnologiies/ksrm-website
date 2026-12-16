import { apiGet, apiPost, apiPatch, apiDelete } from "./api-client";

export type DownloadCategory = "SYLLABUS" | "QUESTION_PAPER" | "BROCHURE" | "AFFIDAVIT" | "FORM" | "OTHER";

// Page/section slugs a document can be routed to, so it appears on that
// public page's "Downloads & Resources" block. Keep the value (slug) stable;
// the label is what the admin sees in the dropdown.
export const PAGE_SECTIONS: { value: string; label: string }[] = [
  { value: "kgcet", label: "KGCET — results, notifications" },
  { value: "research.policies", label: "Research → RDC Policies" },
  { value: "committees", label: "Committees" },
  { value: "policies", label: "Policies" },
  { value: "academics.service-rules", label: "Academics → Service Rules" },
  { value: "students.policies", label: "Student Policies & Procedures" },
  { value: "students.rules", label: "Student Rules" },
  { value: "students.data", label: "Student Data" },
  { value: "faculty.policies", label: "Faculty Policies and Procedures" },
  { value: "faculty.rules", label: "Faculty Rules" },
  { value: "faculty.data", label: "Faculty Data" },
  { value: "research.documents", label: "Research → Additional Documents" },
  { value: "edc", label: "EDC — Entrepreneurship Development Cell" },
  { value: "iic", label: "IIC — Institution's Innovation Council" },
  // IQAC is split into its page's tabs so an upload lands in the right one -
  // an AQAR report under AQAR Reports, an apex-body document under Apex
  // Bodies - instead of the page's catch-all block at the bottom.
  { value: "professional-chapters", label: "Campus Life → Professional Chapters" },
  { value: "college-fest", label: "Campus Life → College Fest" },
  { value: "health-facilities", label: "Campus Life → Health Facilities" },
  // The Ombudsperson's appointment order sits in its own block on the About
  // page rather than that page's general document list.
  { value: "about.ombudsman", label: "About → Ombudsman" },
  { value: "iqac.composition", label: "IQAC → Composition" },
  // Minutes, AQARs, survey and annual reports are shown on the NAAC page now
  // (the college's IQAC outline). Their values are unchanged, so every file
  // already filed under them stays put; only the label says where it shows.
  { value: "iqac.minutes", label: "NAAC → Minutes of Meeting" },
  { value: "iqac.aqar", label: "NAAC → AQARs" },
  { value: "iqac.survey", label: "NAAC → Student Satisfaction Survey" },
  { value: "iqac.annualreports", label: "NAAC → Annual Reports" },
  { value: "iqac.nirf", label: "NIRF" },
  { value: "iqac", label: "IQAC → Other Documents" },
  // One per NAAC tab that had no section of its own.
  { value: "naac.dvv", label: "NAAC → DVV" },
  { value: "naac.ssr", label: "NAAC → SSR" },
  { value: "naac.aaa", label: "NAAC → Academic & Administrative Audit (AAA)" },
  { value: "naac.code-of-conduct", label: "NAAC → Code of Conduct" },
  { value: "naac.policies", label: "NAAC → Policies and Handbooks" },
  { value: "naac.feedback", label: "NAAC → Stakeholders Feedback" },
  { value: "naac.best-practices", label: "NAAC → Best Practices" },
  { value: "naac.distinctiveness", label: "NAAC → Institutional Distinctiveness" },
  { value: "naac", label: "NAAC" },
  { value: "nba", label: "NBA → DCS Reports" },
  // A dash, not a dot: everything under "nba." is served only through the
  // protected viewer. Certificates are published openly, so they sit outside it.
  { value: "nba-certificates", label: "NBA → Certificate" },
  { value: "alumni", label: "Alumni" },
  { value: "syllabus", label: "Syllabus" },
  // Examinations is split into its page's sub-sections so an upload lands in
  // the right list (e.g. a timetable under Time Tables, results under Exam
  // Results) instead of the page's catch-all block.
  { value: "examinations.calendars", label: "Examinations → Academic Calendars" },
  { value: "examinations.notifications", label: "Examinations → Notifications" },
  { value: "examinations.timetables", label: "Examinations → Time Tables" },
  { value: "examinations.results", label: "Examinations → Exam Results" },
  // Examination rules and the student code of conduct. Its own section rather
  // than the catch-all so the college can publish conduct rules where students
  // look for them, and so those documents cannot be swept into another block
  // by a title match.
  { value: "examinations.rules", label: "Examinations → Rules & Regulations" },
  { value: "examinations", label: "Examinations → Other Documents" },
  { value: "research", label: "Research" },
  { value: "library", label: "Library" },
  { value: "sports", label: "Sports" },
  { value: "cultural", label: "Cultural" },
  { value: "nss", label: "NSS" },
  { value: "hostels", label: "Hostels" },
  { value: "transport", label: "Transport" },
  { value: "anti-ragging", label: "Anti-Ragging" },
  { value: "admissions", label: "Admissions" },
  { value: "placements", label: "Placements" },
  // --- Pages wired up in the "every page manageable" pass. Each has a
  // matching <PageResources section="..."/> on its public page, so anything
  // uploaded here actually renders there.
  { value: "about", label: "About Us" },
  { value: "about.organogram", label: "About → Organogram" },
  { value: "about.newsletters", label: "About → Newsletters" },
  { value: "about.financecommittee", label: "About → Finance Committee (Annual Accounts)" },
  { value: "about.committees", label: "About → List of Committees" },
  { value: "accreditation", label: "Accreditation" },
  { value: "mandatory-disclosure", label: "Mandatory Disclosure" },
  { value: "events", label: "Events" },
  { value: "careers", label: "Careers" },
  { value: "contact", label: "Contact Us" },
  { value: "academics.calendar", label: "Academics → Academic Calendar" },
  { value: "academics.courses-intake", label: "Academics → Courses & Intake" },
  { value: "academics.fee-structure", label: "Academics → Fee Structure" },
  { value: "academics.regulations", label: "Academics → Regulations" },
  { value: "academics.faculty", label: "Academics → Faculty" },
  { value: "admissions.ug", label: "Admissions → B.Tech (UG)" },
  { value: "admissions.pg", label: "Admissions → PG" },
  { value: "admissions.diploma", label: "Admissions → Diploma" },
  { value: "campus-facilities", label: "Campus Facilities" },
  { value: "grievance", label: "Grievance Redressal" },
  { value: "startup-cell", label: "Campus Life → Startup Cell" },
  { value: "campus-life.industry-institute-interaction", label: "Campus Life → Industry Institute Interaction" },
  { value: "equal-opportunity-cell", label: "Campus Life → Equal Opportunity Cell" },
  { value: "sedg-cell", label: "Campus Life → SEDG Cell" },
  { value: "facilities-for-differently-abled", label: "Campus Life → Facilities for Differently-Abled" },
  { value: "placements.internships", label: "Placements → Internships" },
  { value: "placements.mous", label: "Placements → MoUs" },
  { value: "placements.recruiters", label: "Placements → Our Recruiters" },
  { value: "placements.record", label: "Placements → Placement Record" },
  { value: "placements.trainings", label: "Placements → Trainings" },
]

export interface Download {
  id: number;
  title: string;
  description: string | null;
  category: DownloadCategory;
  pageSection: string | null;
  groupLabel: string | null;
  /** Slash-separated logical folder path; null keeps the document flat. */
  folderPath?: string | null;
  /** Academic year, e.g. "AY 2026-27". Null = not year-specific. */
  academicYear: string | null;
  /** Set by the Syllabus screen: which regulation this belongs to, and the
   *  branch it is for. Null on everything uploaded before that screen existed,
   *  which the public page still files by matching words in the title. */
  syllabusRegulationId?: number | null;
  syllabusBranch?: string | null;
  fileUrl: string;
  /** Media Library reference, or null when using a manually-typed fileUrl
   * (legacy path, still supported). */
  mediaId: number | null;
  departmentId: number | null;
  sortOrder: number;
  isActive: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  deletedBy: number | null;
  version: number;
}

export interface DownloadInput {
  title: string;
  description?: string | null;
  category: DownloadCategory;
  pageSection?: string | null;
  groupLabel?: string | null;
  folderPath?: string | null;
  academicYear?: string | null;
  syllabusRegulationId?: number | null;
  syllabusBranch?: string | null;
  fileUrl: string;
  /** Pass the picked Media's id to link it; pass `null` explicitly to
   * unlink and fall back to manually editing fileUrl. */
  mediaId?: number | null;
  departmentId?: number;
  sortOrder?: number;
  isActive?: boolean;
}

/**
 * Page sections deliberately NOT managed on the Page Content screen.
 *
 * The whole Examinations page - its documents AND its wording - is managed in
 * Admin -> Exam Notifications instead, so an examinations admin has one screen
 * rather than two.
 *
 * Exported because the sidebar and Page Content must agree: the sidebar lists
 * the pages, Page Content renders them, and when only one of them filtered the
 * sidebar offered links that opened an empty picker.
 *
 * These stay in PAGE_SECTIONS above - Documents, Gallery and the bulk uploader
 * still need them as routing targets. This governs one screen's page list.
 */
export const SECTIONS_MANAGED_ELSEWHERE = new Set([
  // Syllabus, for the same reason: every one of its seventy files carries
  // pageSection "syllabus", so Page Content and Academics -> Syllabus were
  // two windows onto one library, each showing it differently. The Syllabus
  // screen owns the headings, the regulations, the files and the page's
  // wording, which is all this page has.
  "syllabus",
  "examinations",
  "examinations.results",
  "examinations.notifications",
  "examinations.timetables",
  "examinations.calendars",
  "examinations.rules",
]);

/** The pages the Page Content screen offers. */
export const PAGE_CONTENT_SECTIONS = PAGE_SECTIONS.filter(
  (s) => !SECTIONS_MANAGED_ELSEWHERE.has(s.value),
);

export function getDownloadsPublic(
  category?: DownloadCategory,
  departmentId?: number,
  pageSection?: string,
): Promise<Download[]> {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (departmentId !== undefined) params.set("departmentId", String(departmentId));
  if (pageSection) params.set("pageSection", pageSection);
  const query = params.toString() ? `?${params.toString()}` : "";
  return apiGet<Download[]>(`/downloads${query}`);
}

export function getDownloadsAdmin(includeDeleted = false, departmentId?: number, mediaId?: number): Promise<Download[]> {
  const params = new URLSearchParams();
  if (departmentId !== undefined) params.set("departmentId", String(departmentId));
  if (includeDeleted) params.set("includeDeleted", "true");
  if (mediaId !== undefined) params.set("mediaId", String(mediaId));
  const query = params.toString() ? `?${params.toString()}` : "";
  return apiGet<Download[]>(`/downloads/admin${query}`);
}

export function createDownload(dto: DownloadInput): Promise<Download> {
  return apiPost<Download>("/downloads", dto);
}

/** One file in a bulk publish - only what differs per document. */
export interface BulkDownloadItem {
  title: string;
  /** Optional when mediaId is set - the server resolves the id to its file URL. */
  fileUrl?: string;
  mediaId?: number;
}

export interface BulkDownloadsInput {
  items: BulkDownloadItem[];
  /** Applied to every item in the batch. */
  category: DownloadCategory;
  pageSection?: string;
  groupLabel?: string;
  folderPath?: string;
  academicYear?: string;
  departmentId?: number;
  isActive?: boolean;
}

/**
 * Publishes many documents at once, sharing category/page/group across them.
 * Files must already be in the Media Library - upload them with
 * bulkUploadMedia first, then pass the resulting ids here.
 */
export function bulkCreateDownloads(dto: BulkDownloadsInput): Promise<Download[]> {
  return apiPost<Download[]>("/downloads/bulk", dto);
}

export function updateDownload(
  id: number,
  dto: Partial<DownloadInput> & { version: number },
): Promise<Download> {
  return apiPatch<Download>(`/downloads/${id}`, dto);
}

export function deleteDownload(id: number): Promise<Download> {
  return apiDelete<Download>(`/downloads/${id}`);
}

export function restoreDownload(id: number): Promise<Download> {
  return apiPost<Download>(`/downloads/${id}/restore`);
}

export function reorderDownloads(items: { id: number; sortOrder: number }[]): Promise<Download[]> {
  return apiPatch<Download[]>("/downloads/reorder", { items });
}

/**
 * Group headings that a page actually renders as its own block.
 *
 * The group label is free text, and that is deliberate - a page can grow a new
 * heading without a code change. But several pages bind a *specific* heading to
 * a designed block, and typing it differently silently drops the document into
 * the page's catch-all list instead. These are those headings, offered as
 * suggestions so the binding ones can be picked rather than remembered.
 */
export const GROUP_SUGGESTIONS: Record<string, string[]> = {
  about: [
    "Strategic Plan & Deployment Documents",
    "Policy Documents",
  ],
  alumni: ["Alumni Meets", "Activity Reports"],
  // The policy categories the college asked for. Offered as buttons rather
  // than a fixed dropdown so a new category is an admin decision, not a code
  // change - the same reasoning as every other group heading here.
  policies: [
    "Academic Policies",
    "Administrative Policies",
    "Student Welfare Policies",
    "Research Policies",
    "IT & Data Policies",
    "Environment & Sustainability Policies",
    "Grievance & Anti-Ragging Policies",
    "Financial Policies",
  ],
  committees: [
    "Statutory Committees",
    "Academic Committees",
    "Administrative Committees",
    "Student Committees",
  ],
  "academics.service-rules": ["Service Rules", "Recruitment", "Promotion", "Leave & Attendance"],
  "students.policies": ["Admission & Enrolment", "Attendance", "Conduct & Discipline", "Examinations", "Grievance & Redressal", "Scholarships & Welfare"],
  "students.rules": ["Code of Conduct", "Hostel Rules", "Transport Rules", "Anti-Ragging", "Library & Lab Rules"],
  "students.data": ["Enrolment & Intake", "Results Analysis", "Progression", "Awards & Achievements"],
  "faculty.policies": ["Recruitment & Selection", "Appraisal & Promotion", "Research & Consultancy", "Leave & Attendance", "Professional Development"],
  "faculty.rules": ["Code of Professional Conduct", "Service Conditions", "Duties & Responsibilities", "Disciplinary Procedure"],
  "faculty.data": ["Faculty Strength", "Qualifications & Experience", "Research & Publications", "Awards & Recognition"],
  "about.financecommittee": ["2025-26", "2024-25", "2023-24", "2022-23", "2021-22"],
  "mandatory-disclosure": [
    "Accreditation Status",
    "UGC Autonomous",
    "Other Statutory Documents",
  ],
};
