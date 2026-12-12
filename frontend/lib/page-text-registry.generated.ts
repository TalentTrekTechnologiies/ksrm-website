// GENERATED FILE - do not edit by hand.
//
// The public pages' own wording, lifted out of the JSX so the CMS can list and
// override it. Produced by the one-time page-text migration.
//
// Editing a default here changes what the site ships and what search engines
// index; editing the wording in the CMS does not touch this file. Slot ids are
// stored in the database - renaming one orphans whatever an admin wrote for it,
// so treat them as permanent.

import type { PageTextPage } from "./page-text-registry"

export const GENERATED_PAGE_TEXT: Record<string, PageTextPage> = {
  "students.policies": {
    label: "Student Policies & Procedures",
    path: "/students/policies-procedures",
    groups: [
      {
        label: "Student Policies & Procedures",
        slots: [
          { id: "student-policies-procedures", label: "Page title", kind: "line", default: "Student Policies & Procedures" },
          { id: "tagline", label: "Tagline", kind: "line", default: "The policies and procedures that apply to students" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "The policies and procedures governing student life at K.S.R.M. College of Engineering - admission, attendance, conduct, examinations, grievances and welfare. Each document opens in full." },
        ],
      },
    ],
  },
  "students.rules": {
    label: "Student Rules",
    path: "/students/rules",
    groups: [
      {
        label: "Student Rules",
        slots: [
          { id: "student-rules", label: "Page title", kind: "line", default: "Student Rules" },
          { id: "tagline", label: "Tagline", kind: "line", default: "The rules students are expected to follow" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "The rules of the college as they apply to students, including the code of conduct, hostel and transport rules, anti-ragging regulations and the use of college facilities." },
        ],
      },
    ],
  },
  "students.data": {
    label: "Student Data",
    path: "/students/data",
    groups: [
      {
        label: "Student Data",
        slots: [
          { id: "student-data", label: "Page title", kind: "line", default: "Student Data" },
          { id: "tagline", label: "Tagline", kind: "line", default: "Enrolment, results and other student statistics" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "Student data published by the college - enrolment and intake figures, results analysis, progression and placement statistics, and the returns filed with regulatory bodies." },
        ],
      },
    ],
  },
  "faculty.policies": {
    label: "Faculty Policies and Procedures",
    path: "/faculty/policies-procedures",
    groups: [
      {
        label: "Faculty Policies and Procedures",
        slots: [
          { id: "faculty-policies-and-procedures", label: "Page title", kind: "line", default: "Faculty Policies and Procedures" },
          { id: "tagline", label: "Tagline", kind: "line", default: "The policies and procedures that apply to faculty" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "The policies and procedures governing faculty at K.S.R.M. College of Engineering - recruitment, appraisal, promotion, research, leave and professional development. Each document opens in full." },
        ],
      },
    ],
  },
  "faculty.rules": {
    label: "Faculty Rules",
    path: "/faculty/rules",
    groups: [
      {
        label: "Faculty Rules",
        slots: [
          { id: "faculty-rules", label: "Page title", kind: "line", default: "Faculty Rules" },
          { id: "tagline", label: "Tagline", kind: "line", default: "The rules and conduct expected of faculty" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "The rules of the college as they apply to its teaching and non-teaching staff, including the code of professional conduct, service conditions and the use of college facilities." },
        ],
      },
    ],
  },
  "faculty.data": {
    label: "Faculty Data",
    path: "/faculty/data",
    groups: [
      {
        label: "Faculty Data",
        slots: [
          { id: "faculty-data", label: "Page title", kind: "line", default: "Faculty Data" },
          { id: "tagline", label: "Tagline", kind: "line", default: "Faculty strength, qualifications and contributions" },
          { id: "intro", label: "Introduction", kind: "paragraph", default: "Faculty data published by the college - sanctioned and working strength, qualifications and experience, research output, and the returns filed with regulatory bodies." },
        ],
      },
    ],
  },
  // Added with the Committees, Policies and Service Rules pages. Hand-written
  // rather than generated: the migration that produced this file was a
  // one-time pass over the pages that existed then, and these came later. The
  // shape and the "slot ids are permanent" rule are the same.
  "committees": {
    label: "Committees",
    path: "/committees",
    groups: [
      {
        label: "Committees",
        slots: [
          { id: "committees", label: "Page title", kind: "line", default: "Committees" },
          {
            id: "the-committees-that-govern-and",
            label: "Tagline",
            kind: "line",
            default: "The committees that govern and support the work of the college",
          },
          {
            id: "k-s-r-m-college",
            label: "Introduction",
            kind: "paragraph",
            default:
              "K.S.R.M. College of Engineering is governed and supported by a number of statutory and institutional committees. Each committee's constitution, members and responsibilities are published below, along with its minutes and related papers.",
          },
          {
            id: "committee-documents",
            label: "Documents heading",
            kind: "line",
            default: "Committee Documents",
          },
        ],
      },
    ],
  },
  "policies": {
    label: "Policies",
    path: "/policies",
    groups: [
      {
        label: "Policies",
        slots: [
          { id: "policies", label: "Page title", kind: "line", default: "Policies" },
          {
            id: "the-policies-that-govern-college",
            label: "Tagline",
            kind: "line",
            default: "The policies that govern college life, academics and administration",
          },
          {
            id: "k-s-r-m-college",
            label: "Introduction",
            kind: "paragraph",
            default:
              "K.S.R.M. College of Engineering publishes the policies under which it operates, so that students, staff and the public can read the rules that apply to them. Policies are grouped by category below; each document opens in full.",
          },
        ],
      },
    ],
  },
  "academics.service-rules": {
    label: "Academics - Service Rules",
    path: "/academics/service-rules",
    groups: [
      {
        label: "Service Rules",
        slots: [
          { id: "service-rules", label: "Page title", kind: "line", default: "Service Rules" },
          {
            id: "conditions-of-service-for-staff",
            label: "Tagline",
            kind: "line",
            default: "Conditions of service for the teaching and non-teaching staff",
          },
          {
            id: "k-s-r-m-college",
            label: "Introduction",
            kind: "paragraph",
            default:
              "K.S.R.M. College of Engineering, an autonomous institution affiliated to JNTUA and run by the Kandula Obul Reddy Charities, sets out the terms on which its teaching and non-teaching staff are appointed and serve. The service rules covering recruitment, promotion, leave, conduct and related matters are published below.",
          },
        ],
      },
    ],
  },
  "about": {
    label: "About Us",
    path: "/about",
    groups: [
      {
        label: "K.S.R.M. College of Engineering",
        slots: [
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering",
            kind: "line",
            default: "K.S.R.M. College of Engineering",
          },
        ],
      },
      {
        label: "Vision & Mission",
        slots: [
          {
            id: "vision-mission",
            label: "Vision & Mission",
            kind: "line",
            default: "Vision & Mission",
          },
          {
            id: "our-vision",
            label: "Our Vision",
            kind: "line",
            default: "Our Vision",
          },
          {
            id: "to-evolve-as-center-of",
            label: "To evolve as center of repute for providing quality academic...",
            kind: "paragraph",
            default: "To evolve as center of repute for providing quality academic programs amalgamated with creative learning and research excellence to produce graduates with leadership qualities, ethical and human values to serve the nation.",
          },
          {
            id: "our-mission",
            label: "Our Mission",
            kind: "line",
            default: "Our Mission",
          },
        ],
      },
      {
        label: "Leadership",
        slots: [
          {
            id: "leadership",
            label: "Leadership",
            kind: "line",
            default: "Leadership",
          },
        ],
      },
      {
        label: "Board of Studies",
        slots: [
          {
            id: "joint-board-of-studies",
            label: "Board of Studies",
            kind: "line",
            default: "Board of Studies",
          },
        ],
      },
      {
        label: "Strategic Plan & Deployment Documents",
        slots: [
          {
            id: "strategic-plan-deployment-documents",
            label: "Strategic Plan & Deployment Documents",
            kind: "line",
            default: "Strategic Plan & Deployment Documents",
          },
        ],
      },
      {
        label: "Institutional Policy Documents",
        slots: [
          {
            id: "institutional-policy-documents",
            label: "Institutional Policy Documents",
            kind: "line",
            default: "Institutional Policy Documents",
          },
        ],
      },
      {
        label: "Get In Touch",
        slots: [
          {
            id: "get-in-touch",
            label: "Get In Touch",
            kind: "line",
            default: "Get In Touch",
          },
          {
            id: "find-us",
            label: "Find Us",
            kind: "line",
            default: "Find Us",
          },
          {
            id: "contact-us",
            label: "Contact Us",
            kind: "line",
            default: "Contact Us",
          },
          {
            id: "connect-with-us",
            label: "Connect With Us",
            kind: "line",
            default: "Connect With Us",
          },
        ],
      },
      {
        label: "Objectives",
        slots: [
          {
            id: "goals.0",
            label: "Objectives 1",
            kind: "line",
            default: "To procure textbooks and reference books to meet user needs.",
          },
          {
            id: "goals.1",
            label: "Objectives 2",
            kind: "line",
            default: "To purchase and collect technical and management books of National and International reputation.",
          },
          {
            id: "goals.2",
            label: "Objectives 3",
            kind: "line",
            default: "To subscribe and maintain Technical and Management Journals.",
          },
          {
            id: "goals.3",
            label: "Objectives 4",
            kind: "line",
            default: "To provide congenial environment for users within Library premises.",
          },
          {
            id: "goals.4",
            label: "Objectives 5",
            kind: "line",
            default: "To create and provide auxiliary services to user community to augment information dissemination.",
          },
          {
            id: "goals.5",
            label: "Objectives 6",
            kind: "line",
            default: "To devise and maintain procedures for smooth administration of library.",
          },
          {
            id: "goals.6",
            label: "Objectives 7",
            kind: "line",
            default: "To respond quickly to the needs of user community.",
          },
        ],
      },
      {
        label: "Newspapers",
        slots: [
          {
            id: "newspapers.0",
            label: "Newspapers 1",
            kind: "line",
            default: "The Hindu",
          },
          {
            id: "newspapers.1",
            label: "Newspapers 2",
            kind: "line",
            default: "Deccan Chronicle",
          },
          {
            id: "newspapers.2",
            label: "Newspapers 3",
            kind: "line",
            default: "Business Line",
          },
          {
            id: "newspapers.3",
            label: "Newspapers 4",
            kind: "line",
            default: "Hans India",
          },
          {
            id: "newspapers.4",
            label: "Newspapers 5",
            kind: "line",
            default: "Andhra Jyothi",
          },
          {
            id: "newspapers.5",
            label: "Newspapers 6",
            kind: "line",
            default: "Eenadu",
          },
          {
            id: "newspapers.6",
            label: "Newspapers 7",
            kind: "line",
            default: "Saakshi",
          },
          {
            id: "newspapers.7",
            label: "Newspapers 8",
            kind: "line",
            default: "Vaartha",
          },
          {
            id: "newspapers.8",
            label: "Newspapers 9",
            kind: "line",
            default: "Praja Sakthi",
          },
          {
            id: "newspapers.9",
            label: "Newspapers 10",
            kind: "line",
            default: "Andhra Bhoomi",
          },
          {
            id: "newspapers.10",
            label: "Newspapers 11",
            kind: "line",
            default: "Andhra Prabha",
          },
        ],
      },
      {
        label: "Rules & Regulations",
        slots: [
          {
            id: "rules.0",
            label: "Rules & Regulations 1",
            kind: "line",
            default: "Transaction hours: 09:00 am to 05:00 pm on all working days.",
          },
          {
            id: "rules.1",
            label: "Rules & Regulations 2",
            kind: "line",
            default: "Each student is allowed to loan three (03) books at any time for a loan period of 15 days.",
          },
          {
            id: "rules.2",
            label: "Rules & Regulations 3",
            kind: "line",
            default: "A student can extend a loan for two consecutive times, each of 15 days duration.",
          },
          {
            id: "rules.3",
            label: "Rules & Regulations 4",
            kind: "line",
            default: "A loan can be extended if the renewal request is made within the due date. A loan cannot be extended after the due date.",
          },
          {
            id: "rules.4",
            label: "Rules & Regulations 5",
            kind: "line",
            default: "A loan is extended if there is no hold on that title.",
          },
          {
            id: "rules.5",
            label: "Rules & Regulations 6",
            kind: "line",
            default: "Late returns will be levied a late return fine of one rupee per day per book. After 30 days, two rupees per day per book will be collected.",
          },
          {
            id: "rules.6",
            label: "Rules & Regulations 7",
            kind: "line",
            default: "A student can request a hold on a book. The book will be reserved for the student for three days after its immediate availability. After the reserve period the book goes to the general pool and the hold becomes void.",
          },
        ],
      },
      {
        label: "Guidelines for readers",
        slots: [
          {
            id: "guidelines.0",
            label: "Guidelines for readers 1",
            kind: "line",
            default: "Identity card is a must for entering the Library and using the Library facilities.",
          },
          {
            id: "guidelines.1",
            label: "Guidelines for readers 2",
            kind: "line",
            default: "All readers must sign the gate register kept at the entry point of the Library.",
          },
          {
            id: "guidelines.2",
            label: "Guidelines for readers 3",
            kind: "line",
            default: "Maintain silence in the Library.",
          },
          {
            id: "guidelines.3",
            label: "Guidelines for readers 4",
            kind: "line",
            default: "Do not displace books in racks. Each book has a designated location.",
          },
          {
            id: "guidelines.4",
            label: "Guidelines for readers 5",
            kind: "line",
            default: "Members shall not engage in conversation in any part of the Library, so as to avoid disturbance to other readers.",
          },
          {
            id: "guidelines.5",
            label: "Guidelines for readers 6",
            kind: "line",
            default: "Members shall not write upon, damage or mark any book belonging to the Central Library.",
          },
          {
            id: "guidelines.6",
            label: "Guidelines for readers 7",
            kind: "line",
            default: "Members are responsible for any damage caused by them to books or any other property belonging to the Central Library.",
          },
          {
            id: "guidelines.7",
            label: "Guidelines for readers 8",
            kind: "line",
            default: "Members leaving the Library shall stop at the exit point so that materials borrowed or taken out of the Library can be checked.",
          },
          {
            id: "guidelines.8",
            label: "Guidelines for readers 9",
            kind: "line",
            default: "Members caught tearing pages or stealing books will be suspended forthwith from Central Library facilities, and further disciplinary action will be initiated by the college authority.",
          },
        ],
      },
    ],
  },
  "academics": {
    label: "Academics",
    path: "/academics",
    groups: [
      {
        label: "Academics",
        slots: [
          {
            id: "academics",
            label: "Academics",
            kind: "line",
            default: "Academics",
          },
          {
            id: "programmes-curriculum-regulations-and-everything",
            label: "Programmes, curriculum, regulations and everything academic.",
            kind: "line",
            default: "Programmes, curriculum, regulations and everything academic.",
          },
        ],
      },
      {
        label: "LINKS (8 items)",
        slots: [
          {
            id: "LINKS.0.blurb",
            label: "1. blurb - Programmes offered and sanctioned intake.",
            kind: "line",
            default: "Programmes offered and sanctioned intake.",
          },
          {
            id: "LINKS.0.label",
            label: "1. label - Courses & Intake",
            kind: "line",
            default: "Courses & Intake",
          },
          {
            id: "LINKS.1.blurb",
            label: "2. blurb - Regulation-wise syllabus for every programme...",
            kind: "line",
            default: "Regulation-wise syllabus for every programme.",
          },
          {
            id: "LINKS.1.label",
            label: "2. label - Syllabus",
            kind: "line",
            default: "Syllabus",
          },
          {
            id: "LINKS.2.blurb",
            label: "3. blurb - Academic regulations and examination rules.",
            kind: "line",
            default: "Academic regulations and examination rules.",
          },
          {
            id: "LINKS.2.label",
            label: "3. label - Regulations",
            kind: "line",
            default: "Regulations",
          },
          {
            id: "LINKS.3.blurb",
            label: "4. blurb - Term dates, examinations and holidays.",
            kind: "line",
            default: "Term dates, examinations and holidays.",
          },
          {
            id: "LINKS.3.label",
            label: "4. label - Academic Calendar",
            kind: "line",
            default: "Academic Calendar",
          },
          {
            id: "LINKS.4.blurb",
            label: "5. blurb - Programme-wise tuition and admission fees.",
            kind: "line",
            default: "Programme-wise tuition and admission fees.",
          },
          {
            id: "LINKS.4.label",
            label: "5. label - Fee Structure",
            kind: "line",
            default: "Fee Structure",
          },
          {
            id: "LINKS.5.blurb",
            label: "6. blurb - Faculty across all departments.",
            kind: "line",
            default: "Faculty across all departments.",
          },
          {
            id: "LINKS.5.label",
            label: "6. label - Faculty",
            kind: "line",
            default: "Faculty",
          },
          {
            id: "LINKS.6.blurb",
            label: "7. blurb - How to apply and eligibility.",
            kind: "line",
            default: "How to apply and eligibility.",
          },
          {
            id: "LINKS.6.label",
            label: "7. label - Admissions",
            kind: "line",
            default: "Admissions",
          },
          {
            id: "LINKS.7.blurb",
            label: "8. blurb - Diploma programmes offered.",
            kind: "line",
            default: "Diploma programmes offered.",
          },
          {
            id: "LINKS.7.label",
            label: "8. label - Diploma",
            kind: "line",
            default: "Diploma",
          },
        ],
      },
    ],
  },
  "academics.admissions": {
    label: "Academics -> Admissions",
    path: "/academics/admissions",
    groups: [
      {
        label: "Admissions",
        slots: [
          {
            id: "admissions",
            label: "Admissions",
            kind: "line",
            default: "Admissions",
          },
          {
            id: "content",
            label: "Content",
            kind: "line",
            default: "Content",
          },
        ],
      },
    ],
  },
  "academics.calendar": {
    label: "Academics -> Academic Calendar",
    path: "/academics/academic-calendar",
    groups: [
      {
        label: "Academic Calendar",
        slots: [
          {
            id: "academic-calendar",
            label: "Academic Calendar",
            kind: "line",
            default: "Academic Calendar",
          },
          {
            id: "stay-on-track-with-semester",
            label: "Stay on track with semester schedules, exam timetables and i...",
            kind: "line",
            default: "Stay on track with semester schedules, exam timetables and important academic dates",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering follows the academic calenda...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering follows the academic calendar prescribed by JNTUA (Jawaharlal Nehru Technological University Anantapur). The calendar includes important dates for semester classes, examinations, and academic activities. Download regulation-wise academic calendars below.",
          },
        ],
      },
      {
        label: "Download Academic Calendars by Year",
        slots: [
          {
            id: "download-academic-calendars-by-year",
            label: "Download Academic Calendars by Year",
            kind: "line",
            default: "Download Academic Calendars by Year",
          },
          {
            id: "examination-section",
            label: "Examination Section",
            kind: "line",
            default: "Examination Section",
          },
          {
            id: "for-calendar-queries-and-exam",
            label: "For calendar queries and exam timetable information",
            kind: "line",
            default: "For calendar queries and exam timetable information",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
    ],
  },
  "academics.courses-intake": {
    label: "Academics -> Courses & Intake",
    path: "/academics/courses-intake",
    groups: [
      {
        label: "Courses Offered & Intake",
        slots: [
          {
            id: "courses-offered-intake",
            label: "Courses Offered & Intake",
            kind: "line",
            default: "Courses Offered & Intake",
          },
          {
            id: "aicte-approved-programmes-with-strong",
            label: "AICTE approved programmes with strong industry alignment",
            kind: "line",
            default: "AICTE approved programmes with strong industry alignment",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering offers AICTE approved underg...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering offers AICTE approved undergraduate, postgraduate and management programmes affiliated to Jawaharlal Nehru Technological University Anantapur (JNTUA). The college holds UGC Autonomous status and is recognized for excellence in engineering education.",
          },
          {
            id: "approvals.0",
            label: "Approval badge 1",
            kind: "line",
            default: "AICTE Approved",
          },
          {
            id: "approvals.1",
            label: "Approval badge 2",
            kind: "line",
            default: "Affiliated to JNTUA",
          },
          {
            id: "approvals.2",
            label: "Approval badge 3",
            kind: "line",
            default: "UGC Autonomous",
          },
          {
            id: "approvals.3",
            label: "Approval badge 4",
            kind: "line",
            default: "NAAC Accredited",
          },
          {
            id: "approvals.4",
            label: "Approval badge 5",
            kind: "line",
            default: "NBA Accredited (select programmes)",
          },
          {
            id: "eapcetCode",
            label: "EAPCET / ICET code",
            kind: "line",
            default: "K.S.R.M.",
          },
          {
            id: "use-this-code-during-eapcet",
            label: "Use this code during EAPCET/ICET/PGECET counselling",
            kind: "line",
            default: "Use this code during EAPCET/ICET/PGECET counselling",
          },
          {
            id: "admissions-office",
            label: "Admissions Office",
            kind: "line",
            default: "Admissions Office",
          },
          {
            id: "for-enquiries-regarding-courses-and",
            label: "For enquiries regarding courses and admissions",
            kind: "line",
            default: "For enquiries regarding courses and admissions",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
    ],
  },
  "academics.diploma": {
    label: "Academics -> Diploma",
    path: "/academics/diploma",
    groups: [
      {
        label: "Diploma",
        slots: [
          {
            id: "diploma",
            label: "Diploma",
            kind: "line",
            default: "Diploma",
          },
          {
            id: "content",
            label: "Content",
            kind: "line",
            default: "Content",
          },
        ],
      },
    ],
  },
  "academics.fee-structure": {
    label: "Academics -> Fee Structure",
    path: "/academics/fee-structure",
    groups: [
      {
        label: "Fee Structure",
        slots: [
          {
            id: "fee-structure",
            label: "Fee Structure",
            kind: "line",
            default: "Fee Structure",
          },
          {
            id: "transparent-and-affordable-education",
            label: "Transparent and Affordable Education",
            kind: "line",
            default: "Transparent and Affordable Education",
          },
          {
            id: "fees-are-subject-to-revision",
            label: "Fees are subject to revision by APSCHE (Andhra Pradesh State...",
            kind: "paragraph",
            default: "Fees are subject to revision by APSCHE (Andhra Pradesh State Council for Higher Education) and the University. All fees mentioned are annual fees unless stated otherwise. The college reserves the right to modify the fee structure as per directives from the government and regulatory bodies.",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering is committed to providing qu...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering is committed to providing quality education at competitive and affordable fee rates. Our transparent fee structure ensures that deserving students are not held back by financial constraints. Various scholarships and fee waivers are available to meritorious and economically disadvantaged students.",
          },
        ],
      },
      {
        label: "Fee Structure by Programme",
        slots: [
          {
            id: "fee-structure-by-programme",
            label: "Fee Structure by Programme",
            kind: "line",
            default: "Fee Structure by Programme",
          },
        ],
      },
      {
        label: "Scholarships & Financial Assistance",
        slots: [
          {
            id: "scholarships-financial-assistance",
            label: "Scholarships & Financial Assistance",
            kind: "line",
            default: "Scholarships & Financial Assistance",
          },
          {
            id: "accounts-fee-management-office",
            label: "Accounts & Fee Management Office",
            kind: "line",
            default: "Accounts & Fee Management Office",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
      {
        label: "scholarships (6 items)",
        slots: [
          {
            id: "scholarships.0.desc",
            label: "1. desc - Scholarships up to 50% of annual fee for stu...",
            kind: "paragraph",
            default: "Scholarships up to 50% of annual fee for students with exceptional academic performance in entrance exams and board examinations.",
          },
          {
            id: "scholarships.0.title",
            label: "1. title - Merit-based Scholarships",
            kind: "line",
            default: "Merit-based Scholarships",
          },
          {
            id: "scholarships.1.desc",
            label: "2. desc - Reduced fee structure and partial scholarshi...",
            kind: "paragraph",
            default: "Reduced fee structure and partial scholarships available for management quota students as per college policies.",
          },
          {
            id: "scholarships.1.title",
            label: "2. title - Management Quota Scholarships",
            kind: "line",
            default: "Management Quota Scholarships",
          },
          {
            id: "scholarships.2.desc",
            label: "3. desc - As per government directives, eligible stude...",
            kind: "paragraph",
            default: "As per government directives, eligible students from SC/ST/OBC categories receive fee concessions and scholarships.",
          },
          {
            id: "scholarships.2.title",
            label: "3. title - SC/ST/OBC Scholarships",
            kind: "line",
            default: "SC/ST/OBC Scholarships",
          },
          {
            id: "scholarships.3.desc",
            label: "4. desc - Merit-based fee concessions for students sel...",
            kind: "line",
            default: "Merit-based fee concessions for students selected to college sports teams and tournaments.",
          },
          {
            id: "scholarships.3.title",
            label: "4. title - Sports Scholarships",
            kind: "line",
            default: "Sports Scholarships",
          },
          {
            id: "scholarships.5.desc",
            label: "5. desc - Fee concessions up to 100% for students from...",
            kind: "paragraph",
            default: "Fee concessions up to 100% for students from economically weaker sections as per government norms.",
          },
          {
            id: "scholarships.5.title",
            label: "5. title - Economically Weaker Section (EWS)",
            kind: "line",
            default: "Economically Weaker Section (EWS)",
          },
          {
            id: "scholarships.6.desc",
            label: "6. desc - Students are encouraged to apply for state a...",
            kind: "paragraph",
            default: "Students are encouraged to apply for state and central government scholarships for which they are eligible.",
          },
          {
            id: "scholarships.6.title",
            label: "6. title - Government Scholarships",
            kind: "line",
            default: "Government Scholarships",
          },
        ],
      },
    ],
  },
  "academics.regulations": {
    label: "Academics -> Regulations",
    path: "/academics/regulations",
    groups: [
      {
        label: "Regulations",
        slots: [
          {
            id: "regulations",
            label: "Regulations",
            kind: "line",
            default: "Regulations",
          },
          {
            id: "academic-rules-and-guidelines",
            label: "Academic Rules and Guidelines",
            kind: "line",
            default: "Academic Rules and Guidelines",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering follows comprehensive regula...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering follows comprehensive regulations for all academic programmes as prescribed by JNTUA (Jawaharlal Nehru Technological University Ananthapuramu). These regulations govern admission, curriculum, assessment, and graduation requirements. Students are expected to adhere to all regulations outlined in this section.",
          },
        ],
      },
      {
        label: "Academic Regulations",
        slots: [
          {
            id: "academic-regulations",
            label: "Academic Regulations",
            kind: "line",
            default: "Academic Regulations",
          },
        ],
      },
      {
        label: "Examination and Assessment Rules",
        slots: [
          {
            id: "examination-and-assessment-rules",
            label: "Examination and Assessment Rules",
            kind: "line",
            default: "Examination and Assessment Rules",
          },
          {
            id: "all-regulations-are-subject-to",
            label: "All regulations are subject to amendments as per directives ...",
            kind: "paragraph",
            default: "All regulations are subject to amendments as per directives from JNTUA and APSCHE (Andhra Pradesh State Council for Higher Education). Students are advised to refer to the official regulation documents and check with their respective departments for any clarifications or updates. The college reserves the right to modify regulations to ensure quality education and regulatory compliance.",
          },
        ],
      },
      {
        label: "regulations (4 items)",
        slots: [
        ],
      },
    ],
  },
  "accreditation": {
    label: "Accreditation",
    path: "/accreditation",
    groups: [
      {
        label: "Accreditations & Rankings",
        slots: [
          {
            id: "accreditations-rankings",
            label: "Accreditations & Rankings",
            kind: "line",
            default: "Accreditations & Rankings",
          },
          {
            id: "recognition-of-excellence",
            label: "Recognition of Excellence",
            kind: "line",
            default: "Recognition of Excellence",
          },
        ],
      },
      {
        label: "NBA Accreditation",
        slots: [
          {
            id: "nba-accreditation",
            label: "NBA Accreditation",
            kind: "line",
            default: "NBA Accreditation",
          },
          {
            id: "accredited-programs",
            label: "Accredited Programs",
            kind: "line",
            default: "Accredited Programs",
          },
          {
            id: "all-b-tech-engineering-programs",
            label: "All B.Tech engineering programs are accredited by the Nation...",
            kind: "paragraph",
            default: "All B.Tech engineering programs are accredited by the National Board of Accreditation (NBA), recognizing excellence in engineering education.",
          },
        ],
      },
      {
        label: "NAAC A+ Accreditation",
        slots: [
          {
            id: "naac-a-accreditation",
            label: "NAAC A+ Accreditation",
            kind: "line",
            default: "NAAC A+ Accreditation",
          },
          {
            id: "highest-grade-recognition",
            label: "Highest Grade Recognition",
            kind: "line",
            default: "Highest Grade Recognition",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College has been accredited with A+ grade by the Na...",
            kind: "paragraph",
            default: "K.S.R.M. College has been accredited with A+ grade by the National Assessment and Accreditation Council (NAAC), the highest rating in the framework. This recognition reflects our commitment to academic excellence, research, infrastructure development, and institutional governance.",
          },
          {
            id: "accreditation-grade",
            label: "Accreditation Grade",
            kind: "line",
            default: "Accreditation Grade",
          },
          {
            id: "a-highest",
            label: "A+ (Highest)",
            kind: "line",
            default: "A+ (Highest)",
          },
          {
            id: "valid-until",
            label: "Valid Until",
            kind: "line",
            default: "Valid Until",
          },
        ],
      },
      {
        label: "NIRF Rankings",
        slots: [
          {
            id: "nirf-rankings",
            label: "NIRF Rankings",
            kind: "line",
            default: "NIRF Rankings",
          },
          {
            id: "national-institutional-ranking-framework",
            label: "National Institutional Ranking Framework",
            kind: "line",
            default: "National Institutional Ranking Framework",
          },
          {
            id: "k-s-r-m-college-2",
            label: "K.S.R.M. College is consistently ranked in the NIRF by the M...",
            kind: "paragraph",
            default: "K.S.R.M. College is consistently ranked in the NIRF by the Ministry of Education, demonstrating our commitment to academic excellence and institutional development.",
          },
        ],
      },
      {
        label: "Affiliations & Recognition",
        slots: [
          {
            id: "affiliations-recognition",
            label: "Affiliations & Recognition",
            kind: "line",
            default: "Affiliations & Recognition",
          },
          {
            id: "jntua-affiliation",
            label: "JNTUA Affiliation",
            kind: "line",
            default: "JNTUA Affiliation",
          },
          {
            id: "affiliated-to-jawaharlal-nehru-technological",
            label: "Affiliated to Jawaharlal Nehru Technological University Anan...",
            kind: "paragraph",
            default: "Affiliated to Jawaharlal Nehru Technological University Anantapur, enabling collaboration while maintaining academic autonomy.",
          },
          {
            id: "ugc-autonomous-status",
            label: "UGC Autonomous Status",
            kind: "line",
            default: "UGC Autonomous Status",
          },
          {
            id: "granted-autonomous-status-by-university",
            label: "Granted autonomous status by University Grants Commission in...",
            kind: "paragraph",
            default: "Granted autonomous status by University Grants Commission in 2016, recognizing institutional excellence and academic autonomy.",
          },
        ],
      },
      {
        label: "Quality Assurance & Excellence",
        slots: [
          {
            id: "quality-assurance-excellence",
            label: "Quality Assurance & Excellence",
            kind: "line",
            default: "Quality Assurance & Excellence",
          },
          {
            id: "our-accreditations-and-rankings-reflect",
            label: "Our accreditations and rankings reflect our commitment to pr...",
            kind: "paragraph",
            default: "Our accreditations and rankings reflect our commitment to providing world-class engineering education",
          },
        ],
      },
      {
        label: "nirfStats (3 items)",
        slots: [
          {
            id: "nirfStats.0.label",
            label: "1. label - Engineering",
            kind: "line",
            default: "Engineering",
          },
          {
            id: "nirfStats.1.label",
            label: "2. label - Overall",
            kind: "line",
            default: "Overall",
          },
          {
            id: "nirfStats.2.label",
            label: "3. label - Innovation",
            kind: "line",
            default: "Innovation",
          },
        ],
      },
    ],
  },
  "admissions": {
    label: "Admissions",
    path: "/admissions",
    groups: [
      {
        label: "Admissions",
        slots: [
          {
            id: "admissions",
            label: "Admissions",
            kind: "line",
            default: "Admissions",
          },
          {
            id: "join-ksrm-college-of-engineering",
            label: "Join KSRM College of Engineering",
            kind: "line",
            default: "Join KSRM College of Engineering",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering offers quality technical edu...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering offers quality technical education through multiple academic pathways. Explore our undergraduate, postgraduate, and diploma programs designed to shape future engineers and innovators.",
          },
        ],
      },
      {
        label: "cards (3 items)",
        slots: [
          {
            id: "cards.0.desc",
            label: "1. desc - B.Tech Undergraduate Programs",
            kind: "line",
            default: "B.Tech Undergraduate Programs",
          },
          {
            id: "cards.0.title",
            label: "1. title - UG Programs",
            kind: "line",
            default: "UG Programs",
          },
          {
            id: "cards.1.desc",
            label: "2. desc - M.Tech & MBA Programs",
            kind: "line",
            default: "M.Tech & MBA Programs",
          },
          {
            id: "cards.1.title",
            label: "2. title - PG Programs",
            kind: "line",
            default: "PG Programs",
          },
          {
            id: "cards.2.desc",
            label: "3. desc - Diploma Engineering Programs",
            kind: "line",
            default: "Diploma Engineering Programs",
          },
          {
            id: "cards.2.title",
            label: "3. title - Diploma",
            kind: "line",
            default: "Diploma",
          },
        ],
      },
    ],
  },
  "admissions.diploma": {
    label: "Admissions -> Diploma",
    path: "/admissions/diploma",
    groups: [
      {
        label: "Diploma Programs",
        slots: [
          {
            id: "diploma-programs",
            label: "Diploma Programs",
            kind: "line",
            default: "Diploma Programs",
          },
          {
            id: "join-polytechnic-build-your-career",
            label: "Join Polytechnic, Build Your Career",
            kind: "line",
            default: "Join Polytechnic, Build Your Career",
          },
          {
            id: "k-s-r-m-offers",
            label: "K.S.R.M. offers industry-oriented diploma programs designed ...",
            kind: "paragraph",
            default: "K.S.R.M. offers industry-oriented diploma programs designed to prepare students for practical engineering roles. Our 3-year programs combine theoretical knowledge with hands-on training.",
          },
        ],
      },
      {
        label: "Available Programs",
        slots: [
          {
            id: "available-programs",
            label: "Available Programs",
            kind: "line",
            default: "Available Programs",
          },
          {
            id: "subject-to-approval-by-statutory",
            label: "* Subject to approval by Statutory Bodies",
            kind: "line",
            default: "* Subject to approval by Statutory Bodies",
          },
        ],
      },
      {
        label: "Why Choose Our Diploma?",
        slots: [
          {
            id: "why-choose-our-diploma",
            label: "Why Choose Our Diploma?",
            kind: "line",
            default: "Why Choose Our Diploma?",
          },
        ],
      },
      {
        label: "Accreditations & Rankings",
        slots: [
          {
            id: "accreditations-rankings",
            label: "Accreditations & Rankings",
            kind: "line",
            default: "Accreditations & Rankings",
          },
        ],
      },
      {
        label: "Bus Routes Available",
        slots: [
          {
            id: "bus-routes-available",
            label: "Bus Routes Available",
            kind: "line",
            default: "Bus Routes Available",
          },
          {
            id: "transportation-available-from",
            label: "Transportation available from:",
            kind: "line",
            default: "Transportation available from:",
          },
        ],
      },
      {
        label: "Ready to Enroll?",
        slots: [
          {
            id: "ready-to-enroll",
            label: "Ready to Enroll?",
            kind: "line",
            default: "Ready to Enroll?",
          },
          {
            id: "contact-us-for-more-information",
            label: "Contact us for more information about admissions and campus ...",
            kind: "line",
            default: "Contact us for more information about admissions and campus facilities.",
          },
        ],
      },
      {
        label: "features (6 items)",
        slots: [
          {
            id: "features.0.desc",
            label: "1. desc - Industry-oriented training programs with pla...",
            kind: "line",
            default: "Industry-oriented training programs with placement assistance and real-world experience",
          },
          {
            id: "features.0.title",
            label: "1. title - Industry-Oriented Training",
            kind: "line",
            default: "Industry-Oriented Training",
          },
          {
            id: "features.1.desc",
            label: "2. desc - 24x7 Wi-Fi facility with 1 Gbps bandwidth co...",
            kind: "line",
            default: "24x7 Wi-Fi facility with 1 Gbps bandwidth connectivity throughout campus",
          },
          {
            id: "features.1.title",
            label: "2. title - 24x7 Wi-Fi Connectivity",
            kind: "line",
            default: "24x7 Wi-Fi Connectivity",
          },
          {
            id: "features.2.desc",
            label: "3. desc - Separate hostels for Girls & Boys with Wi-Fi...",
            kind: "line",
            default: "Separate hostels for Girls & Boys with Wi-Fi and hot water facilities",
          },
          {
            id: "features.2.title",
            label: "3. title - Residential Facilities",
            kind: "line",
            default: "Residential Facilities",
          },
          {
            id: "features.3.desc",
            label: "4. desc - Bus facility available from multiple locatio...",
            kind: "paragraph",
            default: "Bus facility available from multiple locations including Kadapa, Rayachoti & surrounding areas",
          },
          {
            id: "features.3.title",
            label: "4. title - Transportation",
            kind: "line",
            default: "Transportation",
          },
          {
            id: "features.4.desc",
            label: "5. desc - Paid internship opportunities in industry, a...",
            kind: "paragraph",
            default: "Paid internship opportunities in industry, academic institutions, and research organizations",
          },
          {
            id: "features.4.title",
            label: "5. title - Internship Opportunities",
            kind: "line",
            default: "Internship Opportunities",
          },
          {
            id: "features.5.desc",
            label: "6. desc - Fully air-conditioned residential facility o...",
            kind: "line",
            default: "Fully air-conditioned residential facility on campus",
          },
          {
            id: "features.5.title",
            label: "6. title - Air-Conditioned Facility",
            kind: "line",
            default: "Air-Conditioned Facility",
          },
        ],
      },
      {
        label: "rankings (4 items)",
        slots: [
          {
            id: "rankings.0.title",
            label: "1. title - Careers360 Rating",
            kind: "line",
            default: "Careers360 Rating",
          },
          {
            id: "rankings.1.title",
            label: "2. title - SII Gold Band",
            kind: "line",
            default: "SII Gold Band",
          },
          {
            id: "rankings.2.title",
            label: "3. title - STEM Rankings 2025",
            kind: "line",
            default: "STEM Rankings 2025",
          },
          {
            id: "rankings.3.title",
            label: "4. title - The Week Rankings 2025",
            kind: "line",
            default: "The Week Rankings 2025",
          },
        ],
      },
    ],
  },
  "admissions.pg": {
    label: "Admissions -> PG",
    path: "/admissions/pg",
    groups: [
      {
        label: "Postgraduate Programs",
        slots: [
          {
            id: "postgraduate-programs",
            label: "Postgraduate Programs",
            kind: "line",
            default: "Postgraduate Programs",
          },
          {
            id: "m-tech-mba-programs-at",
            label: "M.Tech & MBA Programs at KSRM",
            kind: "line",
            default: "M.Tech & MBA Programs at KSRM",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College offers specialized postgraduate programs in...",
            kind: "paragraph",
            default: "K.S.R.M. College offers specialized postgraduate programs including M.Tech in five engineering specializations and an MBA program. Our PG programs focus on research, innovation, and industry-relevant skills.",
          },
          {
            id: "m-tech-programs",
            label: "M.Tech Programs",
            kind: "line",
            default: "M.Tech Programs",
          },
          {
            id: "90-seats-across-5-specializations",
            label: "90 Seats across 5 Specializations",
            kind: "line",
            default: "90 Seats across 5 Specializations",
          },
          {
            id: "mba-program",
            label: "MBA Program",
            kind: "line",
            default: "MBA Program",
          },
        ],
      },
      {
        label: "Master of Technology (M.Tech)",
        slots: [
          {
            id: "master-of-technology-m-tech",
            label: "Master of Technology (M.Tech)",
            kind: "line",
            default: "Master of Technology (M.Tech)",
          },
        ],
      },
      {
        label: "Master of Business Administration (MBA)",
        slots: [
          {
            id: "master-of-business-administration-mba",
            label: "Master of Business Administration (MBA)",
            kind: "line",
            default: "Master of Business Administration (MBA)",
          },
        ],
      },
    ],
  },
  "admissions.ug": {
    label: "Admissions -> B.Tech (UG)",
    path: "/admissions/ug",
    groups: [
      {
        label: "Undergraduate Programs",
        slots: [
          {
            id: "undergraduate-programs",
            label: "Undergraduate Programs",
            kind: "line",
            default: "Undergraduate Programs",
          },
          {
            id: "b-tech-engineering-programs-at",
            label: "B.Tech Engineering Programs at KSRM",
            kind: "line",
            default: "B.Tech Engineering Programs at KSRM",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College offers eight B.Tech undergraduate programs ...",
            kind: "paragraph",
            default: "K.S.R.M. College offers eight B.Tech undergraduate programs with a total intake of 810 seats. Each program is designed to provide quality technical education with hands-on learning and industry collaboration.",
          },
          {
            id: "total-ug-intake",
            label: "Total UG Intake",
            kind: "line",
            default: "Total UG Intake",
          },
          {
            id: "810-seats-across-8-programs",
            label: "810 Seats across 8 Programs",
            kind: "line",
            default: "810 Seats across 8 Programs",
          },
          {
            id: "admission-code-k-s-r",
            label: "Admission Code: K.S.R.M.",
            kind: "line",
            default: "Admission Code: K.S.R.M.",
          },
          {
            id: "use-the-code-k-s",
            label: "Use the code K.S.R.M. when applying through EAPCET. Admissio...",
            kind: "paragraph",
            default: "Use the code K.S.R.M. when applying through EAPCET. Admissions are merit-based and follow the norms set by JNTUA and the Government of Andhra Pradesh for engineering programs.",
          },
        ],
      },
    ],
  },
  "alumni": {
    label: "Alumni",
    path: "/alumni",
    groups: [
      {
        label: "K.S.R.M. Alumni Association",
        slots: [
          {
            id: "k-s-r-m-alumni",
            label: "K.S.R.M. Alumni Association",
            kind: "line",
            default: "K.S.R.M. Alumni Association",
          },
          {
            id: "connecting-7-498-alumni-worldwide",
            label: "Connecting 7,498+ Alumni Worldwide Since 1985",
            kind: "line",
            default: "Connecting 7,498+ Alumni Worldwide Since 1985",
          },
          {
            id: "the-alumni-association-was-formed",
            label: "The Alumni Association was formed in December 1985. Register...",
            kind: "paragraph",
            default: "The Alumni Association was formed in December 1985. Registered under the Andhra Pradesh Societies Act 35 of 2001, bearing Registration No.92/2004. With chapters in Hyderabad, Bangalore, Chennai and USA.",
          },
        ],
      },
      {
        label: "About Alumni Association",
        slots: [
          {
            id: "about-alumni-association",
            label: "About Alumni Association",
            kind: "line",
            default: "About Alumni Association",
          },
          {
            id: "the-alumni-association-was-formed-2",
            label: "The Alumni Association was formed in December, 1985 with Sri...",
            kind: "paragraph",
            default: "The Alumni Association was formed in December, 1985 with Sri K.Sivananda Reddy as Chief Patron and the Principal as Patron. The association has grown in multifolds with duties and responsibilities shared by Chairman, Secretary, Joint Secretary, Treasurer and three member directors. The Association is registered under the Andhra Pradesh Societies Act 35 of 2001, bearing Registration No.92/2004.",
          },
          {
            id: "to-connect-and-contact-with",
            label: "To connect and contact with all Alumni members in different ...",
            kind: "paragraph",
            default: "To connect and contact with all Alumni members in different parts of the world to create brotherhood among them and establish proper cooperation and coordination, so that everyone is benefited and to involve all Alumni members in the development of the Institute.",
          },
          {
            id: "to-make-every-alumni-member",
            label: "To make every Alumni member upgrade technical skills and bec...",
            kind: "paragraph",
            default: "To make every Alumni member upgrade technical skills and become professional engineers through interaction among all alumni members. And also to make use of the services of Alumni members to upgrade infrastructure facilities in the development of the institution.",
          },
          {
            id: "alumni-activities",
            label: "Alumni Activities",
            kind: "line",
            default: "Alumni Activities",
          },
        ],
      },
      {
        label: "Alumni Chapters",
        slots: [
          {
            id: "alumni-chapters",
            label: "Alumni Chapters",
            kind: "line",
            default: "Alumni Chapters",
          },
        ],
      },
      {
        label: "Alumni Meets",
        slots: [
          {
            id: "alumni-meets",
            label: "Alumni Meets",
            kind: "line",
            default: "Alumni Meets",
          },
        ],
      },
      {
        label: "Alumni Contributions",
        slots: [
          {
            id: "alumni-contributions",
            label: "Alumni Contributions",
            kind: "line",
            default: "Alumni Contributions",
          },
          {
            id: "ksrmce-friends-association-1985-89",
            label: "KSRMCE Friends Association (1985-89 Batch)",
            kind: "line",
            default: "KSRMCE Friends Association (1985-89 Batch)",
          },
        ],
      },
      {
        label: "Activity Reports",
        slots: [
          {
            id: "activity-reports",
            label: "Activity Reports",
            kind: "line",
            default: "Activity Reports",
          },
        ],
      },
      {
        label: "Top Alumni",
        slots: [
          {
            id: "top-alumni",
            label: "Top Alumni",
            kind: "line",
            default: "Top Alumni",
          },
          {
            id: "are-you-a-ksrmce-alumni",
            label: "Are You a KSRMCE Alumni?",
            kind: "line",
            default: "Are You a KSRMCE Alumni?",
          },
          {
            id: "join-our-alumni-network-and",
            label: "Join our alumni network and stay connected with your alma ma...",
            kind: "line",
            default: "Join our alumni network and stay connected with your alma mater.",
          },
        ],
      },
      {
        label: "stats (4 items)",
        slots: [
          {
            id: "stats.0.label",
            label: "1. label - Alumni Members",
            kind: "line",
            default: "Alumni Members",
          },
          {
            id: "stats.1.label",
            label: "2. label - Chapters (India + USA)",
            kind: "line",
            default: "Chapters (India + USA)",
          },
          {
            id: "stats.2.label",
            label: "3. label - Years of Association",
            kind: "line",
            default: "Years of Association",
          },
          {
            id: "stats.3.label",
            label: "4. label - Year Founded",
            kind: "line",
            default: "Year Founded",
          },
        ],
      },
      {
        label: "chapters (4 items)",
        slots: [
          {
            id: "chapters.0.addr",
            label: "1. addr - Plot No.201, Street No.2, Shanti Residence, ...",
            kind: "line",
            default: "Plot No.201, Street No.2, Shanti Residence, Vellachary, Chennai-600042",
          },
          {
            id: "chapters.0.city",
            label: "1. city - Chennai",
            kind: "line",
            default: "Chennai",
          },
          {
            id: "chapters.0.contact",
            label: "1. contact - G. Santhosh Kumar",
            kind: "line",
            default: "G. Santhosh Kumar",
          },
          {
            id: "chapters.0.email",
            label: "1. email - happyguy@yahoo.co.in",
            kind: "line",
            default: "happyguy@yahoo.co.in",
          },
          {
            id: "chapters.1.addr",
            label: "2. addr - Plot No.523, AVR Complex, Indra Nagar, Banga...",
            kind: "line",
            default: "Plot No.523, AVR Complex, Indra Nagar, Bangalore-74",
          },
          {
            id: "chapters.1.city",
            label: "2. city - Bangalore",
            kind: "line",
            default: "Bangalore",
          },
          {
            id: "chapters.1.contact",
            label: "2. contact - E. Giribabu",
            kind: "line",
            default: "E. Giribabu",
          },
          {
            id: "chapters.1.email",
            label: "2. email - giri_anand4@yahoo.co.in",
            kind: "line",
            default: "giri_anand4@yahoo.co.in",
          },
          {
            id: "chapters.2.addr",
            label: "3. addr - Plot No.516, Gokula Apartments, IX Phase, Hi...",
            kind: "line",
            default: "Plot No.516, Gokula Apartments, IX Phase, Hitech-City, Hyderabad-500072",
          },
          {
            id: "chapters.2.city",
            label: "3. city - Hyderabad",
            kind: "line",
            default: "Hyderabad",
          },
          {
            id: "chapters.2.contact",
            label: "3. contact - G. Rajesh Kumar",
            kind: "line",
            default: "G. Rajesh Kumar",
          },
          {
            id: "chapters.2.email",
            label: "3. email - rajesh_reddy22@yahoo.co.in",
            kind: "line",
            default: "rajesh_reddy22@yahoo.co.in",
          },
          {
            id: "chapters.3.addr",
            label: "4. addr - United States of America",
            kind: "line",
            default: "United States of America",
          },
          {
            id: "chapters.3.city",
            label: "4. city - USA Chapter",
            kind: "line",
            default: "USA Chapter",
          },
          {
            id: "chapters.3.contact",
            label: "4. contact - International Chapter",
            kind: "line",
            default: "International Chapter",
          },
          {
            id: "chapters.3.email",
            label: "4. email - alumni@ksrmce.ac.in",
            kind: "line",
            default: "alumni@ksrmce.ac.in",
          },
        ],
      },
      {
        label: "meets (11 items)",
        slots: [
          {
            id: "meets.0.badge",
            label: "1. badge - 2022-23",
            kind: "line",
            default: "2022-23",
          },
          {
            id: "meets.0.label",
            label: "1. label - Alumni Meet 2022-23",
            kind: "line",
            default: "Alumni Meet 2022-23",
          },
          {
            id: "meets.1.badge",
            label: "2. badge - 2021-22",
            kind: "line",
            default: "2021-22",
          },
          {
            id: "meets.1.label",
            label: "2. label - Alumni Meet 2021-22",
            kind: "line",
            default: "Alumni Meet 2021-22",
          },
          {
            id: "meets.2.badge",
            label: "3. badge - 2019-20",
            kind: "line",
            default: "2019-20",
          },
          {
            id: "meets.2.label",
            label: "3. label - Alumni Meet 2019-20",
            kind: "line",
            default: "Alumni Meet 2019-20",
          },
          {
            id: "meets.3.badge",
            label: "4. badge - 2018-19",
            kind: "line",
            default: "2018-19",
          },
          {
            id: "meets.3.label",
            label: "4. label - Alumni Meet 2018-19",
            kind: "line",
            default: "Alumni Meet 2018-19",
          },
          {
            id: "meets.4.badge",
            label: "5. badge - 2017-18",
            kind: "line",
            default: "2017-18",
          },
          {
            id: "meets.4.label",
            label: "5. label - Alumni Meet 2017-18",
            kind: "line",
            default: "Alumni Meet 2017-18",
          },
          {
            id: "meets.5.badge",
            label: "6. badge - 2015-16 (Washington)",
            kind: "line",
            default: "2015-16 (Washington)",
          },
          {
            id: "meets.5.label",
            label: "6. label - Alumni Meet at Washington DC 2015-16",
            kind: "line",
            default: "Alumni Meet at Washington DC 2015-16",
          },
          {
            id: "meets.6.badge",
            label: "7. badge - 2015-16",
            kind: "line",
            default: "2015-16",
          },
          {
            id: "meets.6.label",
            label: "7. label - Alumni Meet 2015-16",
            kind: "line",
            default: "Alumni Meet 2015-16",
          },
          {
            id: "meets.7.badge",
            label: "8. badge - 2014-15",
            kind: "line",
            default: "2014-15",
          },
          {
            id: "meets.7.label",
            label: "8. label - Alumni Meet 2014-15",
            kind: "line",
            default: "Alumni Meet 2014-15",
          },
          {
            id: "meets.8.badge",
            label: "9. badge - 2013-14",
            kind: "line",
            default: "2013-14",
          },
          {
            id: "meets.8.label",
            label: "9. label - Alumni Meet 2013-14",
            kind: "line",
            default: "Alumni Meet 2013-14",
          },
          {
            id: "meets.9.badge",
            label: "10. badge - 2012-13",
            kind: "line",
            default: "2012-13",
          },
          {
            id: "meets.9.label",
            label: "10. label - Alumni Meet 2012-13",
            kind: "line",
            default: "Alumni Meet 2012-13",
          },
          {
            id: "meets.10.badge",
            label: "11. badge - All Years",
            kind: "line",
            default: "All Years",
          },
          {
            id: "meets.10.label",
            label: "11. label - Alumni Meets — Past 5 Years Combined",
            kind: "line",
            default: "Alumni Meets — Past 5 Years Combined",
          },
        ],
      },
      {
        label: "contributions (5 items)",
        slots: [
          {
            id: "contributions.0.desc",
            label: "1. desc - Laboratory development",
            kind: "line",
            default: "Laboratory development",
          },
          {
            id: "contributions.0.period",
            label: "1. period - 1985-89 batch, 2013",
            kind: "line",
            default: "1985-89 batch, 2013",
          },
          {
            id: "contributions.1.desc",
            label: "2. desc - Library and placements development",
            kind: "line",
            default: "Library and placements development",
          },
          {
            id: "contributions.1.period",
            label: "2. period - 1986-90 batch, 2014",
            kind: "line",
            default: "1986-90 batch, 2014",
          },
          {
            id: "contributions.2.desc",
            label: "3. desc - Cash awards for meritorious students",
            kind: "line",
            default: "Cash awards for meritorious students",
          },
          {
            id: "contributions.2.period",
            label: "3. period - 1985-89 batch, 2018",
            kind: "line",
            default: "1985-89 batch, 2018",
          },
          {
            id: "contributions.3.desc",
            label: "4. desc - Scholarships for meritorious students",
            kind: "line",
            default: "Scholarships for meritorious students",
          },
          {
            id: "contributions.3.period",
            label: "4. period - 1985-89 batch, 2019",
            kind: "line",
            default: "1985-89 batch, 2019",
          },
          {
            id: "contributions.4.desc",
            label: "5. desc - Laboratories, placements, digital library, c...",
            kind: "line",
            default: "Laboratories, placements, digital library, campus surveillance",
          },
          {
            id: "contributions.4.period",
            label: "5. period - 1988-92 batch, 2017",
            kind: "line",
            default: "1988-92 batch, 2017",
          },
        ],
      },
      {
        label: "activityReports (12 items)",
        slots: [
          {
            id: "activityReports.0.title",
            label: "1. title - Awareness Program on Industry Needs in Place...",
            kind: "line",
            default: "Awareness Program on Industry Needs in Placements",
          },
          {
            id: "activityReports.1.title",
            label: "2. title - Organise Alumni Meet 2K22",
            kind: "line",
            default: "Organise Alumni Meet 2K22",
          },
          {
            id: "activityReports.2.title",
            label: "3. title - Program on Innovative Solution for Startups",
            kind: "line",
            default: "Program on Innovative Solution for Startups",
          },
          {
            id: "activityReports.3.title",
            label: "4. title - Guest Lecture on behalf of Alumni Associatio...",
            kind: "line",
            default: "Guest Lecture on behalf of Alumni Association",
          },
          {
            id: "activityReports.4.title",
            label: "5. title - Organise World Water Day Celebrations",
            kind: "line",
            default: "Organise World Water Day Celebrations",
          },
          {
            id: "activityReports.5.title",
            label: "6. title - Introduction to Solar PV Systems",
            kind: "line",
            default: "Introduction to Solar PV Systems",
          },
          {
            id: "activityReports.6.title",
            label: "7. title - Webinar on Industrial Automation and Control",
            kind: "line",
            default: "Webinar on Industrial Automation and Control",
          },
          {
            id: "activityReports.7.title",
            label: "8. title - Guest Lecture on Missile Guidance and Contro...",
            kind: "line",
            default: "Guest Lecture on Missile Guidance and Controls",
          },
          {
            id: "activityReports.8.title",
            label: "9. title - Webinar on Cloud Computing Primer",
            kind: "line",
            default: "Webinar on Cloud Computing Primer",
          },
          {
            id: "activityReports.9.title",
            label: "10. title - Webinar on Trends in Information Technology",
            kind: "line",
            default: "Webinar on Trends in Information Technology",
          },
          {
            id: "activityReports.10.title",
            label: "11. title - Webinar on Power BI",
            kind: "line",
            default: "Webinar on Power BI",
          },
          {
            id: "activityReports.11.title",
            label: "12. title - Balancing Research and Teaching",
            kind: "line",
            default: "Balancing Research and Teaching",
          },
        ],
      },
    ],
  },
  "anti-ragging": {
    label: "Anti-Ragging",
    path: "/campus-life/anti-ragging",
    groups: [
      {
        label: "Anti-Ragging",
        slots: [
          {
            id: "anti-ragging",
            label: "Anti-Ragging",
            kind: "line",
            default: "Anti-Ragging",
          },
          {
            id: "zero-tolerance-policy",
            label: "Zero Tolerance Policy",
            kind: "line",
            default: "Zero Tolerance Policy",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering has implemented a strict zer...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering has implemented a strict zero-tolerance anti-ragging policy. The college is committed to creating a safe, inclusive, and harassment-free environment for all students. Ragging in any form is strictly prohibited and will result in severe disciplinary action.",
          },
        ],
      },
      {
        label: "Helpline Numbers",
        slots: [
          {
            id: "helpline-numbers",
            label: "Helpline Numbers",
            kind: "line",
            default: "Helpline Numbers",
          },
          {
            id: "what-constitutes-ragging",
            label: "What Constitutes Ragging",
            kind: "line",
            default: "What Constitutes Ragging",
          },
          {
            id: "punishments",
            label: "Punishments",
            kind: "line",
            default: "Punishments",
          },
        ],
      },
      {
        label: "Anti-Ragging Committee Members",
        slots: [
          {
            id: "anti-ragging-committee-members",
            label: "Anti-Ragging Committee Members",
            kind: "line",
            default: "Anti-Ragging Committee Members",
          },
        ],
      },
      {
        label: "How to Report Ragging",
        slots: [
          {
            id: "how-to-report-ragging",
            label: "How to Report Ragging",
            kind: "line",
            default: "How to Report Ragging",
          },
        ],
      },
      {
        label: "Anti-Ragging Affidavits",
        slots: [
          {
            id: "anti-ragging-affidavits",
            label: "Anti-Ragging Affidavits",
            kind: "line",
            default: "Anti-Ragging Affidavits",
          },
          {
            id: "all-students-and-parents-must",
            label: "All students and parents must submit anti-ragging affidavits...",
            kind: "paragraph",
            default: "All students and parents must submit anti-ragging affidavits at the time of admission, confirming their commitment to adhering to the anti-ragging policy.",
          },
        ],
      },
    ],
  },
  "campus-facilities": {
    label: "Campus Facilities",
    path: "/campus-life/campus-facilities",
    groups: [
      {
        label: "Campus Facilities",
        slots: [
          {
            id: "campus-facilities",
            label: "Campus Facilities",
            kind: "line",
            default: "Campus Facilities",
          },
          {
            id: "a-world-class-campus-built",
            label: "A world-class campus built for academic and personal excelle...",
            kind: "line",
            default: "A world-class campus built for academic and personal excellence",
          },
          {
            id: "spread-across-a-lush-green",
            label: "Spread across a lush green campus in Kadapa, K.S.R.M. Colleg...",
            kind: "paragraph",
            default: "Spread across a lush green campus in Kadapa, K.S.R.M. College of Engineering provides state-of-the-art infrastructure and facilities to support the overall development of students. Our modern campus features academic buildings, residential facilities, recreation areas, and essential amenities.",
          },
        ],
      },
      {
        label: "Campus Infrastructure Tours",
        slots: [
          {
            id: "campus-infrastructure-tours",
            label: "Campus Infrastructure Tours",
            kind: "line",
            default: "Campus Infrastructure Tours",
          },
        ],
      },
      {
        label: "Campus Overview",
        slots: [
          {
            id: "campus-overview",
            label: "Campus Overview",
            kind: "line",
            default: "Campus Overview",
          },
        ],
      },
      {
        label: "Campus Facilities",
        slots: [
          {
            id: "campus-facilities-2",
            label: "Campus Facilities",
            kind: "line",
            default: "Campus Facilities",
          },
        ],
      },
      {
        label: "Explore Our Facilities",
        slots: [
          {
            id: "explore-our-facilities",
            label: "Explore Our Facilities",
            kind: "line",
            default: "Explore Our Facilities",
          },
          {
            id: "campus-administration",
            label: "Campus Administration",
            kind: "line",
            default: "Campus Administration",
          },
          {
            id: "for-questions-about-campus-facilities",
            label: "For questions about campus facilities and infrastructure",
            kind: "line",
            default: "For questions about campus facilities and infrastructure",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
      {
        label: "stats (4 items)",
        slots: [
          {
            id: "stats.0.label",
            label: "1. label - Campus Area",
            kind: "line",
            default: "Campus Area",
          },
          {
            id: "stats.1.label",
            label: "2. label - Buildings",
            kind: "line",
            default: "Buildings",
          },
          {
            id: "stats.2.label",
            label: "3. label - Labs",
            kind: "line",
            default: "Labs",
          },
          {
            id: "stats.3.label",
            label: "4. label - Classrooms",
            kind: "line",
            default: "Classrooms",
          },
        ],
      },
      {
        label: "facilities (16 items)",
        slots: [
          {
            id: "facilities.0.cat",
            label: "1. cat - Academic",
            kind: "line",
            default: "Academic",
          },
          {
            id: "facilities.0.desc",
            label: "1. desc - Spacious, well-ventilated classrooms equippe...",
            kind: "paragraph",
            default: "Spacious, well-ventilated classrooms equipped with projectors, smart boards and adequate seating for effective learning",
          },
          {
            id: "facilities.0.title",
            label: "1. title - Classrooms",
            kind: "line",
            default: "Classrooms",
          },
          {
            id: "facilities.1.cat",
            label: "2. cat - Academic",
            kind: "line",
            default: "Academic",
          },
          {
            id: "facilities.1.desc",
            label: "2. desc - Modern computer labs with high-end workstati...",
            kind: "paragraph",
            default: "Modern computer labs with high-end workstations, licensed software and 24/7 high-speed internet connectivity",
          },
          {
            id: "facilities.1.title",
            label: "2. title - Computer Labs",
            kind: "line",
            default: "Computer Labs",
          },
          {
            id: "facilities.2.cat",
            label: "3. cat - Academic",
            kind: "line",
            default: "Academic",
          },
          {
            id: "facilities.2.desc",
            label: "3. desc - Dedicated research laboratories in each depa...",
            kind: "paragraph",
            default: "Dedicated research laboratories in each department for advanced experimentation and innovation",
          },
          {
            id: "facilities.2.title",
            label: "3. title - Research Labs",
            kind: "line",
            default: "Research Labs",
          },
          {
            id: "facilities.3.cat",
            label: "4. cat - Academic",
            kind: "line",
            default: "Academic",
          },
          {
            id: "facilities.3.desc",
            label: "4. desc - A knowledge hub with 45,000+ books, journals...",
            kind: "paragraph",
            default: "A knowledge hub with 45,000+ books, journals, digital resources and a quiet reading environment",
          },
          {
            id: "facilities.3.title",
            label: "4. title - Central Library",
            kind: "line",
            default: "Central Library",
          },
          {
            id: "facilities.4.cat",
            label: "5. cat - Academic",
            kind: "line",
            default: "Academic",
          },
          {
            id: "facilities.4.desc",
            label: "5. desc - Air-conditioned seminar halls with audio-vis...",
            kind: "paragraph",
            default: "Air-conditioned seminar halls with audio-visual equipment for conferences, workshops and events",
          },
          {
            id: "facilities.4.title",
            label: "5. title - Seminar Halls",
            kind: "line",
            default: "Seminar Halls",
          },
          {
            id: "facilities.5.cat",
            label: "6. cat - Residential",
            kind: "line",
            default: "Residential",
          },
          {
            id: "facilities.5.desc",
            label: "6. desc - On-campus accommodation for 300+ boys with m...",
            kind: "paragraph",
            default: "On-campus accommodation for 300+ boys with mess, Wi-Fi, security and recreational facilities",
          },
          {
            id: "facilities.5.title",
            label: "6. title - Boys Hostel",
            kind: "line",
            default: "Boys Hostel",
          },
          {
            id: "facilities.6.cat",
            label: "7. cat - Residential",
            kind: "line",
            default: "Residential",
          },
          {
            id: "facilities.6.desc",
            label: "7. desc - Safe on-campus accommodation for 200+ girls ...",
            kind: "paragraph",
            default: "Safe on-campus accommodation for 200+ girls with 24/7 CCTV surveillance and dedicated warden",
          },
          {
            id: "facilities.6.title",
            label: "7. title - Girls Hostel",
            kind: "line",
            default: "Girls Hostel",
          },
          {
            id: "facilities.7.cat",
            label: "8. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.7.desc",
            label: "8. desc - Hygienic, affordable food served in the camp...",
            kind: "paragraph",
            default: "Hygienic, affordable food served in the campus canteen and hostel mess — vegetarian and non-vegetarian options",
          },
          {
            id: "facilities.7.title",
            label: "8. title - Canteen & Mess",
            kind: "line",
            default: "Canteen & Mess",
          },
          {
            id: "facilities.8.cat",
            label: "9. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.8.desc",
            label: "9. desc - First aid and health services available on c...",
            kind: "line",
            default: "First aid and health services available on campus with doctor on call",
          },
          {
            id: "facilities.8.title",
            label: "9. title - Medical Centre",
            kind: "line",
            default: "Medical Centre",
          },
          {
            id: "facilities.9.cat",
            label: "10. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.9.desc",
            label: "10. desc - ATM facility available within campus premise...",
            kind: "line",
            default: "ATM facility available within campus premises for the convenience of students and staff",
          },
          {
            id: "facilities.9.title",
            label: "10. title - ATM",
            kind: "line",
            default: "ATM",
          },
          {
            id: "facilities.10.cat",
            label: "11. cat - Sports & Recreation",
            kind: "line",
            default: "Sports & Recreation",
          },
          {
            id: "facilities.10.desc",
            label: "11. desc - Indoor sports hall, cricket ground, football...",
            kind: "paragraph",
            default: "Indoor sports hall, cricket ground, football field, basketball and volleyball courts for athletic pursuits",
          },
          {
            id: "facilities.10.title",
            label: "11. title - Sports Complex",
            kind: "line",
            default: "Sports Complex",
          },
          {
            id: "facilities.11.cat",
            label: "12. cat - Events",
            kind: "line",
            default: "Events",
          },
          {
            id: "facilities.11.desc",
            label: "12. desc - Large auditorium for convocations, cultural ...",
            kind: "paragraph",
            default: "Large auditorium for convocations, cultural events, seminars and college functions with modern facilities",
          },
          {
            id: "facilities.11.title",
            label: "12. title - Auditorium",
            kind: "line",
            default: "Auditorium",
          },
          {
            id: "facilities.12.cat",
            label: "13. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.12.desc",
            label: "13. desc - Fleet of 25+ buses connecting Kadapa city an...",
            kind: "paragraph",
            default: "Fleet of 25+ buses connecting Kadapa city and surrounding districts for students and staff transportation",
          },
          {
            id: "facilities.12.title",
            label: "13. title - Transport Fleet",
            kind: "line",
            default: "Transport Fleet",
          },
          {
            id: "facilities.13.cat",
            label: "14. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.13.desc",
            label: "14. desc - High-speed Wi-Fi connectivity across academi...",
            kind: "paragraph",
            default: "High-speed Wi-Fi connectivity across academic buildings and hostels for seamless connectivity",
          },
          {
            id: "facilities.13.title",
            label: "14. title - Wi-Fi Campus",
            kind: "line",
            default: "Wi-Fi Campus",
          },
          {
            id: "facilities.14.cat",
            label: "15. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.14.desc",
            label: "15. desc - Round-the-clock CCTV monitoring across all c...",
            kind: "paragraph",
            default: "Round-the-clock CCTV monitoring across all campus areas for safety and security of students and staff",
          },
          {
            id: "facilities.14.title",
            label: "15. title - CCTV Surveillance",
            kind: "line",
            default: "CCTV Surveillance",
          },
          {
            id: "facilities.15.cat",
            label: "16. cat - Amenities",
            kind: "line",
            default: "Amenities",
          },
          {
            id: "facilities.15.desc",
            label: "16. desc - Uninterrupted power supply through generator...",
            kind: "paragraph",
            default: "Uninterrupted power supply through generators ensuring 24/7 power availability for all campus operations",
          },
          {
            id: "facilities.15.title",
            label: "16. title - Power Backup",
            kind: "line",
            default: "Power Backup",
          },
        ],
      },
      {
        label: "exploreSections (5 items)",
        slots: [
          {
            id: "exploreSections.0.title",
            label: "1. title - 🔬 Laboratories",
            kind: "line",
            default: "🔬 Laboratories",
          },
          {
            id: "exploreSections.1.title",
            label: "2. title - 📚 Library",
            kind: "line",
            default: "📚 Library",
          },
          {
            id: "exploreSections.2.title",
            label: "3. title - 🏆 Sports & Grounds",
            kind: "line",
            default: "🏆 Sports & Grounds",
          },
          {
            id: "exploreSections.3.title",
            label: "4. title - 🎉 Events & Activities",
            kind: "line",
            default: "🎉 Events & Activities",
          },
          {
            id: "exploreSections.4.title",
            label: "5. title - 🚌 Transportation",
            kind: "line",
            default: "🚌 Transportation",
          },
        ],
      },
    ],
  },
  "campus-life": {
    label: "Campus Life",
    path: "/campus-life",
    groups: [
      {
        label: "Campus Life",
        slots: [
          {
            id: "campus-life",
            label: "Campus Life",
            kind: "line",
            default: "Campus Life",
          },
          {
            id: "facilities-activities-and-student-support",
            label: "Facilities, activities and student support across a green 25...",
            kind: "line",
            default: "Facilities, activities and student support across a green 35-acre campus.",
          },
        ],
      },
      {
        label: "SECTIONS (11 items)",
        slots: [
          {
            id: "SECTIONS.0.blurb",
            label: "1. blurb - Classrooms, laboratories, auditorium and ame...",
            kind: "line",
            default: "Classrooms, laboratories, auditorium and amenities across the campus.",
          },
          {
            id: "SECTIONS.0.label",
            label: "1. label - Campus Facilities",
            kind: "line",
            default: "Campus Facilities",
          },
          {
            id: "SECTIONS.1.blurb",
            label: "2. blurb - Books, journals, digital resources and readi...",
            kind: "line",
            default: "Books, journals, digital resources and reading halls.",
          },
          {
            id: "SECTIONS.1.label",
            label: "2. label - Central Library",
            kind: "line",
            default: "Central Library",
          },
          {
            id: "SECTIONS.2.blurb",
            label: "3. blurb - Separate hostel accommodation for boys and g...",
            kind: "line",
            default: "Separate hostel accommodation for boys and girls.",
          },
          {
            id: "SECTIONS.2.label",
            label: "3. label - Hostels",
            kind: "line",
            default: "Hostels",
          },
          {
            id: "SECTIONS.3.blurb",
            label: "4. blurb - Bus routes and parking across Kadapa and nea...",
            kind: "line",
            default: "Bus routes and parking across Kadapa and nearby towns.",
          },
          {
            id: "SECTIONS.3.label",
            label: "4. label - Transport",
            kind: "line",
            default: "Transport",
          },
          {
            id: "SECTIONS.4.blurb",
            label: "5. blurb - Grounds, indoor courts, gymnasium and tourna...",
            kind: "line",
            default: "Grounds, indoor courts, gymnasium and tournaments.",
          },
          {
            id: "SECTIONS.4.label",
            label: "5. label - Sports",
            kind: "line",
            default: "Sports",
          },
          {
            id: "SECTIONS.5.blurb",
            label: "6. blurb - Cultural club, fests and student performance...",
            kind: "line",
            default: "Cultural club, fests and student performances.",
          },
          {
            id: "SECTIONS.5.label",
            label: "6. label - Cultural",
            kind: "line",
            default: "Cultural",
          },
          {
            id: "SECTIONS.7.blurb",
            label: "8. blurb - National Service Scheme activities and commu...",
            kind: "line",
            default: "National Service Scheme activities and community outreach.",
          },
          {
            id: "SECTIONS.7.label",
            label: "8. label - NSS",
            kind: "line",
            default: "NSS",
          },
          {
            id: "SECTIONS.8.blurb",
            label: "9. blurb - Entrepreneurship Development Cell programmes...",
            kind: "line",
            default: "Entrepreneurship Development Cell programmes.",
          },
          {
            id: "SECTIONS.8.label",
            label: "9. label - EDC",
            kind: "line",
            default: "EDC",
          },
          {
            id: "SECTIONS.9.blurb",
            label: "10. blurb - Incubation support for student and faculty s...",
            kind: "line",
            default: "Incubation support for student and faculty startups.",
          },
          {
            id: "SECTIONS.9.label",
            label: "10. label - Startup Cell",
            kind: "line",
            default: "Startup Cell",
          },
          {
            id: "SECTIONS.10.blurb",
            label: "11. blurb - Anti-ragging committee, affidavits and helpl...",
            kind: "line",
            default: "Anti-ragging committee, affidavits and helpline.",
          },
          {
            id: "SECTIONS.10.label",
            label: "11. label - Anti-Ragging",
            kind: "line",
            default: "Anti-Ragging",
          },
          {
            id: "SECTIONS.13.label",
            label: "14. label - Health Facilities",
            kind: "line",
            default: "Health Facilities",
          },
          {
            id: "SECTIONS.13.blurb",
            label: "14. blurb - Campus health centre, first aid...",
            kind: "line",
            default: "Campus health centre, first aid, ambulance and tie-ups with nearby hospitals.",
          },
          {
            id: "SECTIONS.12.label",
            label: "13. label - College Fest",
            kind: "line",
            default: "College Fest",
          },
          {
            id: "SECTIONS.12.blurb",
            label: "13. blurb - KONNECT and the KSNR Trophy...",
            kind: "line",
            default: "KONNECT and the KSNR Trophy - the annual techno-cultural fest and sports championship.",
          },
          {
            id: "SECTIONS.11.blurb",
            label: "12. blurb - Raise and track student grievances.",
            kind: "line",
            default: "Raise and track student grievances.",
          },
          {
            id: "SECTIONS.11.label",
            label: "12. label - Grievance Redressal",
            kind: "line",
            default: "Grievance Redressal",
          },
        ],
      },
    ],
  },
  "careers": {
    label: "Careers",
    path: "/careers",
    groups: [
      {
        label: "Careers at K.S.R.M.",
        slots: [
          {
            id: "careers-at-k-s-r",
            label: "Careers at K.S.R.M.",
            kind: "line",
            default: "Careers at K.S.R.M.",
          },
          {
            id: "join-our-team-of-excellence",
            label: "Join Our Team of Excellence",
            kind: "line",
            default: "Join Our Team of Excellence",
          },
        ],
      },
      {
        label: "Why Join K.S.R.M.?",
        slots: [
          {
            id: "why-join-k-s-r",
            label: "Why Join K.S.R.M.?",
            kind: "line",
            default: "Why Join K.S.R.M.?",
          },
        ],
      },
      {
        label: "Current Openings",
        slots: [
          {
            id: "current-openings",
            label: "Current Openings",
            kind: "line",
            default: "Current Openings",
          },
        ],
      },
      {
        label: "Ready to Join K.S.R.M.?",
        slots: [
          {
            id: "ready-to-join-k-s",
            label: "Ready to Join K.S.R.M.?",
            kind: "line",
            default: "Ready to Join K.S.R.M.?",
          },
        ],
      },
      {
        label: "whyJoin (4 items)",
        slots: [
          {
            id: "whyJoin.0.desc",
            label: "1. desc - Join an institution recognized for academic ...",
            kind: "line",
            default: "Join an institution recognized for academic excellence",
          },
          {
            id: "whyJoin.0.title",
            label: "1. title - Excellence in Education",
            kind: "line",
            default: "Excellence in Education",
          },
          {
            id: "whyJoin.1.desc",
            label: "2. desc - Contribute to cutting-edge research initiati...",
            kind: "line",
            default: "Contribute to cutting-edge research initiatives",
          },
          {
            id: "whyJoin.1.title",
            label: "2. title - Research Opportunities",
            kind: "line",
            default: "Research Opportunities",
          },
          {
            id: "whyJoin.2.desc",
            label: "3. desc - Work in a collaborative and supportive envir...",
            kind: "line",
            default: "Work in a collaborative and supportive environment",
          },
          {
            id: "whyJoin.2.title",
            label: "3. title - Supportive Culture",
            kind: "line",
            default: "Supportive Culture",
          },
          {
            id: "whyJoin.3.desc",
            label: "4. desc - Access professional development and advancem...",
            kind: "line",
            default: "Access professional development and advancement opportunities",
          },
          {
            id: "whyJoin.3.title",
            label: "4. title - Career Growth",
            kind: "line",
            default: "Career Growth",
          },
        ],
      },
    ],
  },
  "contact": {
    label: "Contact Us",
    path: "/contact",
    groups: [
      {
        label: "Contact Us",
        slots: [
          {
            id: "contact-us",
            label: "Contact Us",
            kind: "line",
            default: "Contact Us",
          },
          {
            id: "we-re-here-to-help",
            label: "We're here to help — reach out to us",
            kind: "line",
            default: "We're here to help — reach out to us",
          },
        ],
      },
      {
        label: "Department Contacts",
        slots: [
          {
            id: "department-contacts",
            label: "Department Contacts",
            kind: "line",
            default: "Department Contacts",
          },
          {
            id: "working-hours",
            label: "📅 Working Hours",
            kind: "line",
            default: "📅 Working Hours",
          },
          {
            id: "monday-to-saturday-9-00",
            label: "Monday to Saturday: 9:00 AM – 5:00 PM",
            kind: "line",
            default: "Monday to Saturday: 9:00 AM – 5:00 PM",
          },
          {
            id: "follow-us",
            label: "Follow Us",
            kind: "line",
            default: "Follow Us",
          },
        ],
      },
    ],
  },
  "cultural": {
    label: "Cultural",
    path: "/campus-life/cultural",
    groups: [
      {
        label: "Cultural Club",
        slots: [
          {
            id: "cultural-club",
            label: "Cultural Club",
            kind: "line",
            default: "Cultural Club",
          },
          {
            id: "celebrating-art-music-tradition",
            label: "Celebrating Art, Music & Tradition",
            kind: "line",
            default: "Celebrating Art, Music & Tradition",
          },
          {
            id: "the-cultural-club-at-ksrmce",
            label: "The Cultural Club at KSRMCE nurtures the artistic and creati...",
            kind: "paragraph",
            default: "The Cultural Club at KSRMCE nurtures the artistic and creative talents of students through a vibrant calendar of cultural events, festivals, and celebrations throughout the year. It serves as a platform for students to showcase their talents in music, dance, drama, and other performing arts while promoting cultural awareness and social cohesion.",
          },
        ],
      },
      {
        label: "Annual Events",
        slots: [
          {
            id: "annual-events",
            label: "Annual Events",
            kind: "line",
            default: "Annual Events",
          },
        ],
      },
      {
        label: "Event Highlights",
        slots: [
          {
            id: "event-highlights",
            label: "Event Highlights",
            kind: "line",
            default: "Event Highlights",
          },
        ],
      },
      {
        label: "Committee Members",
        slots: [
          {
            id: "committee-members",
            label: "Committee Members",
            kind: "line",
            default: "Committee Members",
          },
        ],
      },
    ],
  },
  "degree-verification": {
    label: "Degree Verification",
    path: "/degree-verification",
    groups: [
      {
        label: "Degree Verification",
        slots: [
          {
            id: "degree-verification",
            label: "Degree Verification",
            kind: "line",
            default: "Degree Verification",
          },
          {
            id: "verify-the-authenticity-of-degrees",
            label: "Verify the authenticity of degrees issued by K.S.R.M. Colleg...",
            kind: "line",
            default: "Verify the authenticity of degrees issued by K.S.R.M. College of Engineering",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering provides online degree verif...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering provides online degree verification services through iCredify platform. Employers and institutions can verify the authenticity of degrees and certificates issued by our college.",
          },
        ],
      },
      {
        label: "How to Verify Your Degree",
        slots: [
          {
            id: "how-to-verify-your-degree",
            label: "How to Verify Your Degree",
            kind: "line",
            default: "How to Verify Your Degree",
          },
        ],
      },
      {
        label: "Examination Section",
        slots: [
          {
            id: "examination-section",
            label: "Examination Section",
            kind: "line",
            default: "Examination Section",
          },
        ],
      },
    ],
  },
  "departments": {
    label: "Departments",
    path: "/departments",
    groups: [
      {
        label: "Departments",
        slots: [
          {
            id: "departments",
            label: "Departments",
            kind: "line",
            default: "Departments",
          },
          {
            id: "seven-departments-offering-undergraduate-postgra",
            label: "Departments offering undergraduate, postgraduate, diploma and r...",
            kind: "line",
            default: "Departments offering undergraduate, postgraduate, diploma and research programmes.",
          },
        ],
      },
      {
        label: "DEPARTMENTS (7 items)",
        slots: [
          {
            id: "DEPARTMENTS.0.blurb",
            label: "1. blurb - Software, AI & ML, data science and computin...",
            kind: "line",
            default: "Software, AI & ML, data science and computing systems.",
          },
          {
            id: "DEPARTMENTS.0.name",
            label: "1. name - Computer Science & Engineering",
            kind: "line",
            default: "Computer Science & Engineering",
          },
          {
            id: "DEPARTMENTS.1.blurb",
            label: "2. blurb - Embedded systems, VLSI, signal processing an...",
            kind: "line",
            default: "Embedded systems, VLSI, signal processing and communications.",
          },
          {
            id: "DEPARTMENTS.1.name",
            label: "2. name - Electronics & Communication Engineering",
            kind: "line",
            default: "Electronics & Communication Engineering",
          },
          {
            id: "DEPARTMENTS.2.blurb",
            label: "3. blurb - Power systems, control, machines and renewab...",
            kind: "line",
            default: "Power systems, control, machines and renewable energy.",
          },
          {
            id: "DEPARTMENTS.2.name",
            label: "3. name - Electrical & Electronics Engineering",
            kind: "line",
            default: "Electrical & Electronics Engineering",
          },
          {
            id: "DEPARTMENTS.3.blurb",
            label: "4. blurb - Structures, geotechnical, transportation and...",
            kind: "line",
            default: "Structures, geotechnical, transportation and water resources.",
          },
          {
            id: "DEPARTMENTS.3.name",
            label: "4. name - Civil Engineering",
            kind: "line",
            default: "Civil Engineering",
          },
          {
            id: "DEPARTMENTS.4.blurb",
            label: "5. blurb - Design, thermal, manufacturing and CAD/CAM.",
            kind: "line",
            default: "Design, thermal, manufacturing and CAD/CAM.",
          },
          {
            id: "DEPARTMENTS.4.name",
            label: "5. name - Mechanical Engineering",
            kind: "line",
            default: "Mechanical Engineering",
          },
          {
            id: "DEPARTMENTS.5.blurb",
            label: "6. blurb - Business administration, finance, marketing ...",
            kind: "line",
            default: "Business administration, finance, marketing and HR.",
          },
          {
            id: "DEPARTMENTS.5.name",
            label: "6. name - Management Studies",
            kind: "line",
            default: "Management Studies",
          },
          {
            id: "DEPARTMENTS.6.blurb",
            label: "7. blurb - Mathematics, physics, chemistry and communic...",
            kind: "line",
            default: "Mathematics, physics, chemistry and communication skills.",
          },
          {
            id: "DEPARTMENTS.6.name",
            label: "7. name - Humanities & Sciences",
            kind: "line",
            default: "Humanities & Sciences",
          },
        ],
      },
    ],
  },
  "downloads-page": {
    label: "Downloads",
    path: "/downloads",
    groups: [
      {
        label: "Downloads",
        slots: [
          {
            id: "downloads",
            label: "Downloads",
            kind: "line",
            default: "Downloads",
          },
          {
            id: "syllabi-question-papers-brochures-forms",
            label: "Syllabi, question papers, brochures, forms and other documen...",
            kind: "line",
            default: "Syllabi, question papers, brochures, forms and other documents",
          },
        ],
      },
    ],
  },
  "edc": {
    label: "EDC",
    path: "/campus-life/edc",
    groups: [
      {
        label: "Page",
        slots: [
          {
            id: "content",
            label: "Content",
            kind: "line",
            default: "Content",
          },
        ],
      },
    ],
  },
  "edc-page": {
    label: "EDC (top level)",
    path: "/edc",
    groups: [
      {
        label: "Entrepreneurship Development Cell (EDC)",
        slots: [
          {
            id: "entrepreneurship-development-cell-edc",
            label: "Entrepreneurship Development Cell (EDC)",
            kind: "line",
            default: "Entrepreneurship Development Cell (EDC)",
          },
          {
            id: "developing-entrepreneurs-since-august-2005",
            label: "Developing Entrepreneurs Since August 2005",
            kind: "line",
            default: "Developing Entrepreneurs Since August 2005",
          },
          {
            id: "entrepreneurs-play-a-vital-role",
            label: "Entrepreneurs play a vital role in the economic development ...",
            kind: "paragraph",
            default: "Entrepreneurs play a vital role in the economic development of any region or country. An entrepreneur is a person who organizes, manages and takes the risk of running an enterprise. It is proven that with the right training and adequate motivation, entrepreneurs can be developed. With this objective, the Entrepreneurship Development Cell organizes entrepreneurship development programmes and regularly invites successful entrepreneurs to share their experiences with students. The cell considers its major role is to develop employment providers, not employment seekers. Established in August 2005, the cell plans and implements entrepreneurship development programs including training, education, research and consultancy.",
          },
        ],
      },
      {
        label: "Vision",
        slots: [
          {
            id: "vision",
            label: "Vision",
            kind: "line",
            default: "Vision",
          },
          {
            id: "to-be-a-well-recognized",
            label: "To be a well-recognized center of excellence for entrepreneu...",
            kind: "paragraph",
            default: "To be a well-recognized center of excellence for entrepreneurship development programmes based in an institute of quality learning.",
          },
        ],
      },
      {
        label: "Mission",
        slots: [
          {
            id: "mission",
            label: "Mission",
            kind: "line",
            default: "Mission",
          },
          {
            id: "to-train-and-develop-successful",
            label: "To train and develop Successful Entrepreneurs towards evergr...",
            kind: "line",
            default: "To train and develop Successful Entrepreneurs towards evergreen economic prosperity.",
          },
        ],
      },
      {
        label: "Our Objectives",
        slots: [
          {
            id: "our-objectives",
            label: "Our Objectives",
            kind: "line",
            default: "Our Objectives",
          },
        ],
      },
      {
        label: "DST/NSTEDB Sponsorship",
        slots: [
          {
            id: "dst-nstedb-sponsorship",
            label: "DST/NSTEDB Sponsorship",
            kind: "line",
            default: "DST/NSTEDB Sponsorship",
          },
          {
            id: "the-nstedb-national-science-and",
            label: "The NSTEDB (National Science and Technology Entrepreneurship...",
            kind: "paragraph",
            default: "The NSTEDB (National Science and Technology Entrepreneurship Development Board), DST, New Delhi sanctioned multiple Entrepreneurship Awareness Camps (EACs):",
          },
        ],
      },
      {
        label: "Committee Members",
        slots: [
          {
            id: "committee-members",
            label: "Committee Members",
            kind: "line",
            default: "Committee Members",
          },
        ],
      },
      {
        label: "committee (4 items)",
        slots: [
          {
            id: "committee.0.name",
            label: "1. name - Dr. B. Sudarshan",
            kind: "line",
            default: "Dr. B. Sudarshan",
          },
          {
            id: "committee.0.role",
            label: "1. role - Associate Professor of Mechanical Engineerin...",
            kind: "line",
            default: "Associate Professor of Mechanical Engineering",
          },
          {
            id: "committee.0.tag",
            label: "1. tag - Coordinator",
            kind: "line",
            default: "Coordinator",
          },
          {
            id: "committee.1.name",
            label: "2. name - K. Yaswanth Reddy",
            kind: "line",
            default: "K. Yaswanth Reddy",
          },
          {
            id: "committee.1.role",
            label: "2. role - Student (V sem) Mechanical Engineering",
            kind: "line",
            default: "Student (V sem) Mechanical Engineering",
          },
          {
            id: "committee.1.tag",
            label: "2. tag - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.2.name",
            label: "3. name - K. Prudhvi",
            kind: "line",
            default: "K. Prudhvi",
          },
          {
            id: "committee.2.role",
            label: "3. role - Student (V sem) Mechanical Engineering",
            kind: "line",
            default: "Student (V sem) Mechanical Engineering",
          },
          {
            id: "committee.2.tag",
            label: "3. tag - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.3.name",
            label: "4. name - G. Charan Kumar Reddy",
            kind: "line",
            default: "G. Charan Kumar Reddy",
          },
          {
            id: "committee.3.role",
            label: "4. role - Student (III sem) Mechanical Engineering",
            kind: "line",
            default: "Student (III sem) Mechanical Engineering",
          },
          {
            id: "committee.3.tag",
            label: "4. tag - Member",
            kind: "line",
            default: "Member",
          },
        ],
      },
    ],
  },
  "events": {
    label: "Events",
    path: "/events",
    groups: [
      {
        label: "Campus Events",
        slots: [
          {
            id: "campus-events",
            label: "Campus Events",
            kind: "line",
            default: "Campus Events",
          },
          {
            id: "upcoming-events-and-activities-at",
            label: "Upcoming events and activities at K.S.R.M. College of Engine...",
            kind: "line",
            default: "Upcoming events and activities at K.S.R.M. College of Engineering",
          },
        ],
      },
    ],
  },
  "examinations": {
    label: "Examinations",
    path: "/examinations",
    groups: [
      {
        label: "Examination Portal",
        slots: [
          {
            id: "examination-portal",
            label: "Examination Portal",
            kind: "line",
            default: "Examination Portal",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering (Autonomous)",
            kind: "line",
            default: "K.S.R.M. College of Engineering (Autonomous)",
          },
          {
            id: "access-academic-calendars-exam-timetables",
            label: "Access academic calendars, exam timetables, notifications, r...",
            kind: "paragraph",
            default: "Access academic calendars, exam timetables, notifications, results and all examination-related information.",
          },
        ],
      },
      {
        label: "Latest Notifications",
        slots: [
          {
            id: "latest-notifications",
            label: "Latest Notifications",
            kind: "line",
            default: "Latest Notifications",
          },
        ],
      },
      {
        label: "Academic Calendars",
        slots: [
          {
            id: "academic-calendars",
            label: "Academic Calendars",
            kind: "line",
            default: "Academic Calendars",
          },
        ],
      },
      {
        label: "Exam Time Tables",
        slots: [
          {
            id: "exam-time-tables",
            label: "Exam Time Tables",
            kind: "line",
            default: "Exam Time Tables",
          },
        ],
      },
      {
        label: "Results & Fee Payment",
        slots: [
          {
            id: "results-fee-payment",
            label: "Results & Fee Payment",
            kind: "line",
            default: "Results & Fee Payment",
          },
        ],
      },
      {
        label: "Contact Examination Cell",
        slots: [
          {
            id: "contact-examination-cell",
            label: "Contact Examination Cell",
            kind: "line",
            default: "Contact Examination Cell",
          },
        ],
      },
      {
        label: "quickLinks (7 items)",
        slots: [
          {
            id: "quickLinks.0.label",
            label: "1. label - Academic Calendars",
            kind: "line",
            default: "Academic Calendars",
          },
          {
            id: "quickLinks.1.label",
            label: "2. label - Notifications",
            kind: "line",
            default: "Notifications",
          },
          {
            id: "quickLinks.2.label",
            label: "3. label - Time Tables",
            kind: "line",
            default: "Time Tables",
          },
          {
            id: "quickLinks.3.label",
            label: "4. label - Exam Results",
            kind: "line",
            default: "Exam Results",
          },
          {
            id: "quickLinks.4.label",
            label: "5. label - SBI Challan Form",
            kind: "line",
            default: "SBI Challan Form",
          },
          {
            id: "quickLinks.5.label",
            label: "6. label - Contact Exam Cell",
            kind: "line",
            default: "Contact Exam Cell",
          },
          {
            id: "quickLinks.6.label",
            label: "7. label - Syllabus",
            kind: "line",
            default: "Syllabus",
          },
        ],
      },
    ],
  },
  "gallery-page": {
    label: "Gallery",
    path: "/gallery",
    groups: [
      {
        label: "Campus Gallery",
        slots: [
          {
            id: "campus-gallery",
            label: "Campus Gallery",
            kind: "line",
            default: "Campus Gallery",
          },
          {
            id: "explore-life-at-k-s",
            label: "Explore life at K.S.R.M. College of Engineering",
            kind: "line",
            default: "Explore life at K.S.R.M. College of Engineering",
          },
        ],
      },
      {
        label: "Campus Videos",
        slots: [
          {
            id: "campus-videos",
            label: "Campus Videos",
            kind: "line",
            default: "Campus Videos",
          },
        ],
      },
    ],
  },
  "grievance": {
    label: "Grievance Redressal",
    path: "/campus-life/grievance",
    groups: [
      {
        label: "Grievance Redressal",
        slots: [
          {
            id: "grievance-redressal",
            label: "Grievance Redressal",
            kind: "line",
            default: "Grievance Redressal",
          },
          {
            id: "fair-transparent-resolution",
            label: "Fair & Transparent Resolution",
            kind: "line",
            default: "Fair & Transparent Resolution",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering has established a comprehens...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering has established a comprehensive grievance redressal system to address student concerns and complaints. We believe in fair, transparent, and timely resolution of all grievances while maintaining confidentiality and respecting the dignity of all parties involved.",
          },
        ],
      },
      {
        label: "Types of Grievances Addressed",
        slots: [
          {
            id: "types-of-grievances-addressed",
            label: "Types of Grievances Addressed",
            kind: "line",
            default: "Types of Grievances Addressed",
          },
        ],
      },
      {
        label: "Grievance Resolution Process",
        slots: [
          {
            id: "grievance-resolution-process",
            label: "Grievance Resolution Process",
            kind: "line",
            default: "Grievance Resolution Process",
          },
          {
            id: "chief-grievance-officer",
            label: "Chief Grievance Officer",
            kind: "line",
            default: "Chief Grievance Officer",
          },
          {
            id: "available-for-grievance-filing-and",
            label: "Available for grievance filing and consultation",
            kind: "line",
            default: "Available for grievance filing and consultation",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
          {
            id: "office-hours",
            label: "Office Hours",
            kind: "line",
            default: "Office Hours",
          },
          {
            id: "monday-to-friday-10-00",
            label: "Monday to Friday, 10:00 AM - 4:00 PM",
            kind: "line",
            default: "Monday to Friday, 10:00 AM - 4:00 PM",
          },
        ],
      },
    ],
  },
  "hostels": {
    label: "Hostels",
    path: "/campus-life/hostels",
    groups: [
      {
        label: "Student Hostels",
        slots: [
          {
            id: "student-hostels",
            label: "Student Hostels",
            kind: "line",
            default: "Student Hostels",
          },
          {
            id: "safe-comfortable-living-on-campus",
            label: "Safe, Comfortable Living on Campus",
            kind: "line",
            default: "Safe, Comfortable Living on Campus",
          },
          {
            id: "ksrmce-provides-separate-well-maintained",
            label: "KSRMCE provides separate, well-maintained hostel facilities ...",
            kind: "paragraph",
            default: "KSRMCE provides separate, well-maintained hostel facilities for boys and girls within the campus. The hostels offer a safe, comfortable, and conducive environment for students to live and study, with modern amenities and round-the-clock security. Our hostels foster a sense of community and provide essential support for residential students.",
          },
        ],
      },
      {
        label: "Our Hostels",
        slots: [
          {
            id: "our-hostels",
            label: "Our Hostels",
            kind: "line",
            default: "Our Hostels",
          },
        ],
      },
      {
        label: "Hostel Tours",
        slots: [
          {
            id: "hostel-tours",
            label: "Hostel Tours",
            kind: "line",
            default: "Hostel Tours",
          },
        ],
      },
      {
        label: "Facilities",
        slots: [
          {
            id: "facilities",
            label: "Facilities",
            kind: "line",
            default: "Facilities",
          },
        ],
      },
      {
        label: "hostels (2 items)",
        slots: [
          {
            id: "hostels.0.desc",
            label: "1. desc - Spacious, well-furnished accommodation with ...",
            kind: "paragraph",
            default: "Spacious, well-furnished accommodation with dedicated study areas and recreational facilities.",
          },
          {
            id: "hostels.0.tag",
            label: "1. tag - Male Students",
            kind: "line",
            default: "Male Students",
          },
          {
            id: "hostels.0.title",
            label: "1. title - Boys' Hostel",
            kind: "line",
            default: "Boys' Hostel",
          },
          {
            id: "hostels.1.desc",
            label: "2. desc - Secure, comfortable living spaces with moder...",
            kind: "line",
            default: "Secure, comfortable living spaces with modern amenities and supervised environment.",
          },
          {
            id: "hostels.1.tag",
            label: "2. tag - Female Students",
            kind: "line",
            default: "Female Students",
          },
          {
            id: "hostels.1.title",
            label: "2. title - Girls' Hostel",
            kind: "line",
            default: "Girls' Hostel",
          },
        ],
      },
      {
        label: "facilities (10 items)",
        slots: [
          {
            id: "facilities.0.desc",
            label: "1. desc - Well-ventilated, comfortable rooms with mode...",
            kind: "line",
            default: "Well-ventilated, comfortable rooms with modern furnishings",
          },
          {
            id: "facilities.0.title",
            label: "1. title - Spacious Rooms",
            kind: "line",
            default: "Spacious Rooms",
          },
          {
            id: "facilities.1.desc",
            label: "2. desc - Hygienic, nutritious meals prepared by exper...",
            kind: "line",
            default: "Hygienic, nutritious meals prepared by experienced kitchen staff",
          },
          {
            id: "facilities.1.title",
            label: "2. title - Nutritious Mess Food",
            kind: "line",
            default: "Nutritious Mess Food",
          },
          {
            id: "facilities.2.desc",
            label: "3. desc - Round-the-clock security personnel and CCTV ...",
            kind: "line",
            default: "Round-the-clock security personnel and CCTV surveillance for student safety",
          },
          {
            id: "facilities.2.title",
            label: "3. title - 24/7 Security",
            kind: "line",
            default: "24/7 Security",
          },
          {
            id: "facilities.3.desc",
            label: "4. desc - High-speed internet access in rooms and comm...",
            kind: "line",
            default: "High-speed internet access in rooms and common areas",
          },
          {
            id: "facilities.3.title",
            label: "4. title - Wi-Fi Connectivity",
            kind: "line",
            default: "Wi-Fi Connectivity",
          },
          {
            id: "facilities.4.desc",
            label: "5. desc - Game rooms, TV lounges, and outdoor sports f...",
            kind: "line",
            default: "Game rooms, TV lounges, and outdoor sports facilities for leisure activities",
          },
          {
            id: "facilities.4.title",
            label: "5. title - Recreation Areas",
            kind: "line",
            default: "Recreation Areas",
          },
          {
            id: "facilities.5.desc",
            label: "6. desc - On-campus medical center with qualified staf...",
            kind: "line",
            default: "On-campus medical center with qualified staff for health support",
          },
          {
            id: "facilities.5.title",
            label: "6. title - Medical Care",
            kind: "line",
            default: "Medical Care",
          },
          {
            id: "facilities.6.desc",
            label: "7. desc - In-house laundry facilities with regular was...",
            kind: "line",
            default: "In-house laundry facilities with regular washing and ironing services",
          },
          {
            id: "facilities.6.title",
            label: "7. title - Laundry Services",
            kind: "line",
            default: "Laundry Services",
          },
          {
            id: "facilities.7.desc",
            label: "8. desc - Pure, filtered drinking water available roun...",
            kind: "line",
            default: "Pure, filtered drinking water available round-the-clock",
          },
          {
            id: "facilities.7.title",
            label: "8. title - RO Drinking Water",
            kind: "line",
            default: "RO Drinking Water",
          },
          {
            id: "facilities.8.desc",
            label: "9. desc - Quiet common rooms and reading halls for aca...",
            kind: "line",
            default: "Quiet common rooms and reading halls for academic work",
          },
          {
            id: "facilities.8.title",
            label: "9. title - Study Areas",
            kind: "line",
            default: "Study Areas",
          },
          {
            id: "facilities.9.desc",
            label: "10. desc - Regular maintenance and housekeeping to ensu...",
            kind: "line",
            default: "Regular maintenance and housekeeping to ensure cleanliness",
          },
          {
            id: "facilities.9.title",
            label: "10. title - Maintenance & Upkeep",
            kind: "line",
            default: "Maintenance & Upkeep",
          },
        ],
      },
    ],
  },
  "iic": {
    label: "IIC",
    path: "/iic",
    groups: [
      {
        label: "Institution's Innovation Council (IIC)",
        slots: [
          {
            id: "institution-s-innovation-council-iic",
            label: "Institution's Innovation Council (IIC)",
            kind: "line",
            default: "Institution's Innovation Council (IIC)",
          },
          {
            id: "fostering-innovation-entrepreneurship",
            label: "Fostering Innovation & Entrepreneurship",
            kind: "line",
            default: "Fostering Innovation & Entrepreneurship",
          },
          {
            id: "ministry-of-education-initiative",
            label: "🎓 Ministry of Education Initiative",
            kind: "line",
            default: "🎓 Ministry of Education Initiative",
          },
          {
            id: "established-under-the-innovation-cell",
            label: "Established under the Innovation Cell (MIC), Government of I...",
            kind: "line",
            default: "Established under the Innovation Cell (MIC), Government of India",
          },
          {
            id: "the-institution-s-innovation-council",
            label: "The Institution's Innovation Council (IIC) at K.S.R.M. Colle...",
            kind: "paragraph",
            default: "The Institution's Innovation Council (IIC) at K.S.R.M. College of Engineering is established under the aegis of the Ministry of Education's Innovation Cell (MIC), Government of India. The IIC aims to foster a culture of innovation and entrepreneurship among students and faculty, encouraging them to work on new ideas, prototypes, and startups. It serves as a platform to promote innovation activities, organize workshops, and connect students with the startup ecosystem.",
          },
        ],
      },
      {
        label: "Our Objectives",
        slots: [
          {
            id: "our-objectives",
            label: "Our Objectives",
            kind: "line",
            default: "Our Objectives",
          },
        ],
      },
      {
        label: "Key Activities",
        slots: [
          {
            id: "key-activities",
            label: "Key Activities",
            kind: "line",
            default: "Key Activities",
          },
        ],
      },
      {
        label: "activities (6 items)",
        slots: [
          {
            id: "activities.0.desc",
            label: "1. desc - Regular workshops on design thinking, protot...",
            kind: "line",
            default: "Regular workshops on design thinking, prototyping, and innovation methodologies",
          },
          {
            id: "activities.0.title",
            label: "1. title - Innovation Workshops",
            kind: "line",
            default: "Innovation Workshops",
          },
          {
            id: "activities.1.desc",
            label: "2. desc - Bi-annual hackathons to encourage students t...",
            kind: "paragraph",
            default: "Bi-annual hackathons to encourage students to develop innovative solutions to real-world problems",
          },
          {
            id: "activities.1.title",
            label: "2. title - Idea Hackathons",
            kind: "line",
            default: "Idea Hackathons",
          },
          {
            id: "activities.2.desc",
            label: "3. desc - Intensive training programs for students int...",
            kind: "line",
            default: "Intensive training programs for students interested in launching their own ventures",
          },
          {
            id: "activities.2.title",
            label: "3. title - Startup Bootcamps",
            kind: "line",
            default: "Startup Bootcamps",
          },
          {
            id: "activities.3.desc",
            label: "4. desc - Sessions on intellectual property rights and...",
            kind: "line",
            default: "Sessions on intellectual property rights and patent filing processes",
          },
          {
            id: "activities.3.title",
            label: "4. title - IPR Awareness",
            kind: "line",
            default: "IPR Awareness",
          },
          {
            id: "activities.4.desc",
            label: "5. desc - Connect students with industry experts and s...",
            kind: "line",
            default: "Connect students with industry experts and successful entrepreneurs for guidance",
          },
          {
            id: "activities.4.title",
            label: "5. title - Mentorship Programs",
            kind: "line",
            default: "Mentorship Programs",
          },
          {
            id: "activities.5.desc",
            label: "6. desc - Support and facilitation for participation i...",
            kind: "paragraph",
            default: "Support and facilitation for participation in national innovation and entrepreneurship competitions",
          },
          {
            id: "activities.5.title",
            label: "6. title - National Competitions",
            kind: "line",
            default: "National Competitions",
          },
        ],
      },
    ],
  },
  "iqac": {
    label: "IQAC",
    path: "/iqac",
    groups: [
      {
        label: "Quality Assurance Cell",
        slots: [
          {
            id: "internal-quality-assurance-cell",
            label: "Quality Assurance Cell",
            kind: "line",
            default: "Quality Assurance Cell",
          },
          {
            id: "iqac-k-s-r-m",
            label: "IQAC — K.S.R.M. College of Engineering",
            kind: "line",
            default: "IQAC — K.S.R.M. College of Engineering",
          },
          {
            id: "iqac-was-established-on-18",
            label: "IQAC was established on 18-01-2012 following NAAC norms. It ...",
            kind: "paragraph",
            default: "IQAC was established on 18-01-2012 following NAAC norms. It consists of representatives of all stakeholders, committed to institutional quality enhancement through internalization of quality culture and best practices.",
          },
        ],
      },
      {
        label: "About IQAC",
        slots: [
          {
            id: "about-iqac",
            label: "About IQAC",
            kind: "line",
            default: "About IQAC",
          },
          {
            id: "aim",
            label: "🎯 Aim",
            kind: "line",
            default: "🎯 Aim",
          },
          {
            id: "strategies",
            label: "⚙️ Strategies",
            kind: "line",
            default: "⚙️ Strategies",
          },
          {
            id: "functions",
            label: "🔧 Functions",
            kind: "line",
            default: "🔧 Functions",
          },
          {
            id: "quality-policy",
            label: "Quality Policy",
            kind: "line",
            default: "Quality Policy",
          },
          {
            id: "k-s-r-m-is",
            label: "K.S.R.M. is committed to achieve excellence in Teaching, Res...",
            kind: "line",
            default: "K.S.R.M. is committed to achieve excellence in Teaching, Research and Consultancy",
          },
        ],
      },
      {
        label: "IQAC Composition (35 Members)",
        slots: [
          {
            id: "iqac-composition-35-members",
            label: "IQAC Composition (35 Members)",
            kind: "line",
            default: "IQAC Composition (35 Members)",
          },
        ],
      },
      {
        label: "Minutes of Meeting",
        slots: [
          {
            id: "minutes-of-meeting",
            label: "Minutes of Meeting",
            kind: "line",
            default: "Minutes of Meeting",
          },
        ],
      },
      {
        label: "AQAR Reports",
        slots: [
          {
            id: "aqar-reports",
            label: "AQAR Reports",
            kind: "line",
            default: "AQAR Reports",
          },
        ],
      },
      {
        label: "Annual Reports",
        slots: [
          {
            id: "annual-reports-heading",
            label: "Annual Reports",
            kind: "line",
            default: "Annual Reports",
          },
        ],
      },
      {
        label: "Student Satisfaction Survey",
        slots: [
          {
            id: "student-satisfaction-survey",
            label: "Student Satisfaction Survey",
            kind: "line",
            default: "Student Satisfaction Survey",
          },
          {
            id: "feedback-forms",
            label: "Feedback Forms",
            kind: "line",
            default: "Feedback Forms",
          },
        ],
      },
      {
        label: "Contact IQAC",
        slots: [
          {
            id: "contact-iqac",
            label: "Contact IQAC",
            kind: "line",
            default: "Contact IQAC",
          },
        ],
      },
      {
        label: "composition (35 items)",
        slots: [
          {
            id: "composition.0.designation",
            label: "1. designation - Principal",
            kind: "line",
            default: "Principal",
          },
          {
            id: "composition.0.name",
            label: "1. name - Prof. T. Nageswara Prasad",
            kind: "line",
            default: "Prof. T. Nageswara Prasad",
          },
          {
            id: "composition.1.designation",
            label: "2. designation - Vice-Chairman",
            kind: "line",
            default: "Vice-Chairman",
          },
          {
            id: "composition.1.name",
            label: "2. name - Sri K. Madan Mohan Reddy",
            kind: "line",
            default: "Sri K. Madan Mohan Reddy",
          },
          {
            id: "composition.2.designation",
            label: "3. designation - Dean, Academics",
            kind: "line",
            default: "Dean, Academics",
          },
          {
            id: "composition.2.name",
            label: "3. name - Prof. T. Nageswara Prasad",
            kind: "line",
            default: "Prof. T. Nageswara Prasad",
          },
          {
            id: "composition.3.designation",
            label: "4. designation - Dean, R&D",
            kind: "line",
            default: "Dean, R&D",
          },
          {
            id: "composition.3.name",
            label: "4. name - Dr. M. Venkatanarayana",
            kind: "line",
            default: "Dr. M. Venkatanarayana",
          },
          {
            id: "composition.4.designation",
            label: "5. designation - Dean, Faculty Affairs",
            kind: "line",
            default: "Dean, Faculty Affairs",
          },
          {
            id: "composition.4.name",
            label: "5. name - Mr. A. Ramprakash Reddy",
            kind: "line",
            default: "Mr. A. Ramprakash Reddy",
          },
          {
            id: "composition.5.designation",
            label: "6. designation - Dean, Student Affairs",
            kind: "line",
            default: "Dean, Student Affairs",
          },
          {
            id: "composition.5.name",
            label: "6. name - Mrs. B. Manorama Devi",
            kind: "line",
            default: "Mrs. B. Manorama Devi",
          },
          {
            id: "composition.6.designation",
            label: "7. designation - Dean, Training & Placements",
            kind: "line",
            default: "Dean, Training & Placements",
          },
          {
            id: "composition.6.name",
            label: "7. name - Mr. R. Nagaraju",
            kind: "line",
            default: "Mr. R. Nagaraju",
          },
          {
            id: "composition.7.designation",
            label: "8. designation - Dean, Alumni",
            kind: "line",
            default: "Dean, Alumni",
          },
          {
            id: "composition.7.name",
            label: "8. name - Dr. N. Amaranatha Reddy",
            kind: "line",
            default: "Dr. N. Amaranatha Reddy",
          },
          {
            id: "composition.8.designation",
            label: "9. designation - Dean, Industry Relations",
            kind: "line",
            default: "Dean, Industry Relations",
          },
          {
            id: "composition.8.name",
            label: "9. name - Dr. M. Venugopal",
            kind: "line",
            default: "Dr. M. Venugopal",
          },
          {
            id: "composition.9.designation",
            label: "10. designation - Dean, Industry Institution Cell",
            kind: "line",
            default: "Dean, Industry Institution Cell",
          },
          {
            id: "composition.9.name",
            label: "10. name - Dr. V. Giridhar",
            kind: "line",
            default: "Dr. V. Giridhar",
          },
          {
            id: "composition.10.designation",
            label: "11. designation - Dean, Innovation & Entrepreneurship",
            kind: "line",
            default: "Dean, Innovation & Entrepreneurship",
          },
          {
            id: "composition.10.name",
            label: "11. name - Dr. T. Elia",
            kind: "line",
            default: "Dr. T. Elia",
          },
          {
            id: "composition.11.designation",
            label: "12. designation - Controller of Examinations",
            kind: "line",
            default: "Controller of Examinations",
          },
          {
            id: "composition.11.name",
            label: "12. name - Dr. M. V. Ravi Kishore Reddy",
            kind: "line",
            default: "Dr. M. V. Ravi Kishore Reddy",
          },
          {
            id: "composition.12.designation",
            label: "13. designation - HoD, Civil",
            kind: "line",
            default: "HoD, Civil",
          },
          {
            id: "composition.12.name",
            label: "13. name - Dr. G. Chennakesava Reddy",
            kind: "line",
            default: "Dr. G. Chennakesava Reddy",
          },
          {
            id: "composition.13.designation",
            label: "14. designation - HoD, EEE",
            kind: "line",
            default: "HoD, EEE",
          },
          {
            id: "composition.13.name",
            label: "14. name - Dr. M.S. Priyadarshini",
            kind: "line",
            default: "Dr. M.S. Priyadarshini",
          },
          {
            id: "composition.14.designation",
            label: "15. designation - HoD, Mechanical",
            kind: "line",
            default: "HoD, Mechanical",
          },
          {
            id: "composition.14.name",
            label: "15. name - Mr. K. Suresh Kumar",
            kind: "line",
            default: "Mr. K. Suresh Kumar",
          },
          {
            id: "composition.15.designation",
            label: "16. designation - HoD, ECE",
            kind: "line",
            default: "HoD, ECE",
          },
          {
            id: "composition.15.name",
            label: "16. name - Dr. M. Venkatanarayana",
            kind: "line",
            default: "Dr. M. Venkatanarayana",
          },
          {
            id: "composition.16.designation",
            label: "17. designation - HoD, CSE",
            kind: "line",
            default: "HoD, CSE",
          },
          {
            id: "composition.16.name",
            label: "17. name - Dr. V. Lokeswara Reddy",
            kind: "line",
            default: "Dr. V. Lokeswara Reddy",
          },
          {
            id: "composition.17.designation",
            label: "18. designation - HoD, H&S",
            kind: "line",
            default: "HoD, H&S",
          },
          {
            id: "composition.17.name",
            label: "18. name - Dr. V. Ramachandra Reddy",
            kind: "line",
            default: "Dr. V. Ramachandra Reddy",
          },
          {
            id: "composition.18.designation",
            label: "19. designation - HoD, MBA",
            kind: "line",
            default: "HoD, MBA",
          },
          {
            id: "composition.18.name",
            label: "19. name - Dr. N. Suhasini",
            kind: "line",
            default: "Dr. N. Suhasini",
          },
          {
            id: "composition.19.designation",
            label: "20. designation - Manager, Broadcom",
            kind: "line",
            default: "Manager, Broadcom",
          },
          {
            id: "composition.19.name",
            label: "20. name - Mrs. G. Sireesha",
            kind: "line",
            default: "Mrs. G. Sireesha",
          },
          {
            id: "composition.20.designation",
            label: "21. designation - MD, Chaitanya Chemicals",
            kind: "line",
            default: "MD, Chaitanya Chemicals",
          },
          {
            id: "composition.20.name",
            label: "21. name - Mr. S. Guru Sankar",
            kind: "line",
            default: "Mr. S. Guru Sankar",
          },
          {
            id: "composition.21.designation",
            label: "22. designation - Health Coordinator",
            kind: "line",
            default: "Health Coordinator",
          },
          {
            id: "composition.21.name",
            label: "22. name - Mr. K. Subramanyam",
            kind: "line",
            default: "Mr. K. Subramanyam",
          },
          {
            id: "composition.22.designation",
            label: "23. designation - Deputy Executive Engineer",
            kind: "line",
            default: "Deputy Executive Engineer",
          },
          {
            id: "composition.22.name",
            label: "23. name - Mr. M. Vara Prasad Reddy",
            kind: "line",
            default: "Mr. M. Vara Prasad Reddy",
          },
          {
            id: "composition.23.designation",
            label: "24. designation - DAS Educational & Welfare NGO",
            kind: "line",
            default: "DAS Educational & Welfare NGO",
          },
          {
            id: "composition.23.name",
            label: "24. name - Mr. M. Obul Das",
            kind: "line",
            default: "Mr. M. Obul Das",
          },
          {
            id: "composition.24.designation",
            label: "25. designation - Student",
            kind: "line",
            default: "Student",
          },
          {
            id: "composition.24.name",
            label: "25. name - Ms. K. Shanmukhi Lasya",
            kind: "line",
            default: "Ms. K. Shanmukhi Lasya",
          },
          {
            id: "composition.25.designation",
            label: "26. designation - Student",
            kind: "line",
            default: "Student",
          },
          {
            id: "composition.25.name",
            label: "26. name - Mr. B. Bala Subramanyam",
            kind: "line",
            default: "Mr. B. Bala Subramanyam",
          },
          {
            id: "composition.26.designation",
            label: "27. designation - Student",
            kind: "line",
            default: "Student",
          },
          {
            id: "composition.26.name",
            label: "27. name - Mrs. K. HarshaVardhini",
            kind: "line",
            default: "Mrs. K. HarshaVardhini",
          },
          {
            id: "composition.27.designation",
            label: "28. designation - Prof., ECE",
            kind: "line",
            default: "Prof., ECE",
          },
          {
            id: "composition.27.name",
            label: "28. name - Dr. V. Vijaya Kishore",
            kind: "line",
            default: "Dr. V. Vijaya Kishore",
          },
          {
            id: "composition.28.designation",
            label: "29. designation - Asso. Prof., CE",
            kind: "line",
            default: "Asso. Prof., CE",
          },
          {
            id: "composition.28.name",
            label: "29. name - Dr. I. Srinivasula Reddy",
            kind: "line",
            default: "Dr. I. Srinivasula Reddy",
          },
          {
            id: "composition.29.designation",
            label: "30. designation - Asst. Prof., CE",
            kind: "line",
            default: "Asst. Prof., CE",
          },
          {
            id: "composition.29.name",
            label: "30. name - Mr. P. Suresh Praveen Kumar",
            kind: "line",
            default: "Mr. P. Suresh Praveen Kumar",
          },
          {
            id: "composition.30.designation",
            label: "31. designation - Asso. Prof., EEE",
            kind: "line",
            default: "Asso. Prof., EEE",
          },
          {
            id: "composition.30.name",
            label: "31. name - Dr. C. Kumar Reddy",
            kind: "line",
            default: "Dr. C. Kumar Reddy",
          },
          {
            id: "composition.31.designation",
            label: "32. designation - Asst. Prof., ME",
            kind: "line",
            default: "Asst. Prof., ME",
          },
          {
            id: "composition.31.name",
            label: "32. name - Mr. A. HariKrishna",
            kind: "line",
            default: "Mr. A. HariKrishna",
          },
          {
            id: "composition.32.designation",
            label: "33. designation - Asso. Prof., ECE",
            kind: "line",
            default: "Asso. Prof., ECE",
          },
          {
            id: "composition.32.name",
            label: "33. name - Dr. K. Pavan Kumar",
            kind: "line",
            default: "Dr. K. Pavan Kumar",
          },
          {
            id: "composition.33.designation",
            label: "34. designation - Asst. Prof., CSE",
            kind: "line",
            default: "Asst. Prof., CSE",
          },
          {
            id: "composition.33.name",
            label: "34. name - Mrs. B. Swetha",
            kind: "line",
            default: "Mrs. B. Swetha",
          },
          {
            id: "composition.34.designation",
            label: "35. designation - Asso. Prof., H&S",
            kind: "line",
            default: "Asso. Prof., H&S",
          },
          {
            id: "composition.34.name",
            label: "35. name - Dr. M. Vijaya Bhaskar Reddy",
            kind: "line",
            default: "Dr. M. Vijaya Bhaskar Reddy",
          },
        ],
      },
      {
        label: "feedbackForms (5 items)",
        slots: [
          {
            id: "feedbackForms.0.label",
            label: "1. label - Alumni Feedback",
            kind: "line",
            default: "Alumni Feedback",
          },
          {
            id: "feedbackForms.1.label",
            label: "2. label - Student Feedback",
            kind: "line",
            default: "Student Feedback",
          },
          {
            id: "feedbackForms.2.label",
            label: "3. label - Parent Feedback",
            kind: "line",
            default: "Parent Feedback",
          },
          {
            id: "feedbackForms.3.label",
            label: "4. label - Teacher Feedback",
            kind: "line",
            default: "Teacher Feedback",
          },
          {
            id: "feedbackForms.4.label",
            label: "5. label - Employer Feedback",
            kind: "line",
            default: "Employer Feedback",
          },
        ],
      },
      {
        label: "apexBodies (3 items)",
        slots: [
          {
            id: "apexBodies.0.label",
            label: "1. label - Governing Body",
            kind: "line",
            default: "Governing Body",
          },
          {
            id: "apexBodies.1.label",
            label: "2. label - Academic Council",
            kind: "line",
            default: "Academic Council",
          },
          {
            id: "apexBodies.2.label",
            label: "3. label - Finance Committee",
            kind: "line",
            default: "Finance Committee",
          },
        ],
      },
      {
        label: "tabs (8 items)",
        slots: [
          {
            id: "tabs.0.label",
            label: "1. label - 📋 About IQAC",
            kind: "line",
            default: "📋 About IQAC",
          },
          {
            id: "tabs.1.label",
            label: "2. label - 👥 Composition",
            kind: "line",
            default: "👥 Composition",
          },
          {
            id: "tabs.2.label",
            label: "3. label - 📅 Minutes & Agenda",
            kind: "line",
            default: "📅 Minutes & Agenda",
          },
          {
            id: "tabs.3.label",
            label: "4. label - 📊 AQAR Reports",
            kind: "line",
            default: "📊 AQAR Reports",
          },
          {
            id: "tabs.4.label",
            label: "5. label - 📝 Student Survey",
            kind: "line",
            default: "📝 Student Survey",
          },
          {
            id: "tabs.7.label",
            label: "6. label - 📄 Annual Reports",
            kind: "line",
            default: "📄 Annual Reports",
          },
          {
            id: "tabs.6.label",
            label: "7. label - 📞 Contact",
            kind: "line",
            default: "📞 Contact",
          },
        ],
      },
    ],
  },
  "naac": {
    label: "NAAC",
    path: "/naac",
    groups: [
      {
        label: "NAAC",
        slots: [
          {
            id: "naac",
            label: "NAAC",
            kind: "line",
            default: "NAAC",
          },
          {
            id: "national-assessment-and-accreditation-council",
            label: "National Assessment and Accreditation Council",
            kind: "line",
            default: "National Assessment and Accreditation Council",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering has been accredited by the N...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering has been accredited by the National Assessment and Accreditation Council (NAAC). NAAC accreditation is a mark of quality assurance recognizing the institution's commitment to providing quality higher education.",
          },
        ],
      },
      {
        label: "NAAC Accreditation Criteria",
        slots: [
          {
            id: "naac-accreditation-criteria",
            label: "NAAC Accreditation Criteria",
            kind: "line",
            default: "NAAC Accreditation Criteria",
          },
        ],
      },
      {
        label: "Key Documents",
        slots: [
          {
            id: "key-documents",
            label: "Key Documents",
            kind: "line",
            default: "Key Documents",
          },
          {
            id: "explore-naac-documentation",
            label: "Explore NAAC Documentation",
            kind: "line",
            default: "Explore NAAC Documentation",
          },
        ],
      },
      {
        label: "criteria (7 items)",
        slots: [
          {
            id: "criteria.0.text",
            label: "1. text - Curriculum design, academic flexibility and ...",
            kind: "line",
            default: "Curriculum design, academic flexibility and enrichment programmes",
          },
          {
            id: "criteria.0.title",
            label: "1. title - Curricular Aspects",
            kind: "line",
            default: "Curricular Aspects",
          },
          {
            id: "criteria.1.text",
            label: "2. text - Student enrollment, teaching methods and eva...",
            kind: "line",
            default: "Student enrollment, teaching methods and evaluation reforms",
          },
          {
            id: "criteria.1.title",
            label: "2. title - Teaching-Learning & Evaluation",
            kind: "line",
            default: "Teaching-Learning & Evaluation",
          },
          {
            id: "criteria.2.text",
            label: "3. text - Research output, patents, consultancy and ex...",
            kind: "line",
            default: "Research output, patents, consultancy and extension activities",
          },
          {
            id: "criteria.2.title",
            label: "3. title - Research, Innovations & Extension",
            kind: "line",
            default: "Research, Innovations & Extension",
          },
          {
            id: "criteria.3.text",
            label: "4. text - Physical facilities, library, IT infrastruct...",
            kind: "line",
            default: "Physical facilities, library, IT infrastructure",
          },
          {
            id: "criteria.3.title",
            label: "4. title - Infrastructure & Learning Resources",
            kind: "line",
            default: "Infrastructure & Learning Resources",
          },
          {
            id: "criteria.4.text",
            label: "5. text - Student services, scholarships, career guida...",
            kind: "line",
            default: "Student services, scholarships, career guidance and alumni",
          },
          {
            id: "criteria.4.title",
            label: "5. title - Student Support & Progression",
            kind: "line",
            default: "Student Support & Progression",
          },
          {
            id: "criteria.5.text",
            label: "6. text - Institutional governance, finance and admini...",
            kind: "line",
            default: "Institutional governance, finance and administration",
          },
          {
            id: "criteria.5.title",
            label: "6. title - Governance, Leadership & Management",
            kind: "line",
            default: "Governance, Leadership & Management",
          },
          {
            id: "criteria.6.text",
            label: "7. text - Gender equity, environmental consciousness a...",
            kind: "line",
            default: "Gender equity, environmental consciousness and best practices",
          },
          {
            id: "criteria.6.title",
            label: "7. title - Institutional Values & Best Practices",
            kind: "line",
            default: "Institutional Values & Best Practices",
          },
        ],
      },
      {
        label: "documents (5 items)",
        slots: [
          {
            id: "documents.0.name",
            label: "1. name - Self Study Report (SSR)",
            kind: "line",
            default: "Self Study Report (SSR)",
          },
          {
            id: "documents.1.name",
            label: "2. name - DVV Clarifications",
            kind: "line",
            default: "DVV Clarifications",
          },
          {
            id: "documents.2.name",
            label: "3. name - AQAR 2023-24",
            kind: "line",
            default: "AQAR 2023-24",
          },
          {
            id: "documents.3.name",
            label: "4. name - Institution Core Values",
            kind: "line",
            default: "Institution Core Values",
          },
          {
            id: "documents.4.name",
            label: "5. name - Code of Professional Conduct",
            kind: "line",
            default: "Code of Professional Conduct",
          },
        ],
      },
    ],
  },
  "news-page": {
    label: "News",
    path: "/news",
    groups: [
      {
        label: "News & Events",
        slots: [
          {
            id: "news-events",
            label: "News & Events",
            kind: "line",
            default: "News & Events",
          },
          {
            id: "stay-updated-with-the-latest",
            label: "Stay updated with the latest from K.S.R.M.",
            kind: "line",
            default: "Stay updated with the latest from K.S.R.M.",
          },
        ],
      },
    ],
  },
  "nss": {
    label: "NSS",
    path: "/campus-life/nss",
    groups: [
      {
        label: "National Service Scheme (NSS)",
        slots: [
          {
            id: "national-service-scheme-nss",
            label: "National Service Scheme (NSS)",
            kind: "line",
            default: "National Service Scheme (NSS)",
          },
          {
            id: "empowering-youth-through-community-service",
            label: "Empowering Youth through Community Service",
            kind: "line",
            default: "Empowering Youth through Community Service",
          },
        ],
      },
      {
        label: "History & Background",
        slots: [
          {
            id: "history-background",
            label: "History & Background",
            kind: "line",
            default: "History & Background",
          },
          {
            id: "national-service-scheme-nss-was",
            label: "National Service Scheme (NSS) was launched in 1969, the birt...",
            kind: "paragraph",
            default: "National Service Scheme (NSS) was launched in 1969, the birth centenary year of Mahatma Gandhi, in 37 universities involving 40,000 students. NSS is an extension dimension to the higher education system to orient student youth to community service while they study. It is implemented by the Ministry of Youth Affairs and Sports, Government of India.",
          },
        ],
      },
      {
        label: "\"NOT ME BUT YOU\"",
        slots: [
          {
            id: "not-me-but-you",
            label: "\"NOT ME BUT YOU\"",
            kind: "line",
            default: "\"NOT ME BUT YOU\"",
          },
          {
            id: "this-powerful-motto-embodies-the",
            label: "This powerful motto embodies the spirit of selfless service,...",
            kind: "paragraph",
            default: "This powerful motto embodies the spirit of selfless service, encouraging NSS volunteers to prioritize the welfare of others and communities over personal interests.",
          },
        ],
      },
      {
        label: "Aims & Objectives",
        slots: [
          {
            id: "aims-objectives",
            label: "Aims & Objectives",
            kind: "line",
            default: "Aims & Objectives",
          },
        ],
      },
      {
        label: "NSS Symbol",
        slots: [
          {
            id: "nss-symbol",
            label: "NSS Symbol",
            kind: "line",
            default: "NSS Symbol",
          },
          {
            id: "nss-symbol-2",
            label: "NSS Symbol",
            kind: "line",
            default: "NSS Symbol",
          },
          {
            id: "the-nss-symbol-is-based",
            label: "The NSS symbol is based on the Rath wheel of the Konark Sun ...",
            kind: "paragraph",
            default: "The NSS symbol is based on the Rath wheel of the Konark Sun Temple in Odisha. The navy blue colour indicates the cosmos of which NSS is a tiny part. The red colour indicates that NSS volunteers are full of energy and high spirit. The giant wheels portray the cycle of creation, preservation and release, signifying movement across time and space.",
          },
        ],
      },
      {
        label: "Annual Activities & Initiatives",
        slots: [
          {
            id: "annual-activities-initiatives",
            label: "Annual Activities & Initiatives",
            kind: "line",
            default: "Annual Activities & Initiatives",
          },
          {
            id: "nss-at-ksrmce-conducts-regular",
            label: "NSS at KSRMCE conducts regular activities and special initia...",
            kind: "paragraph",
            default: "NSS at KSRMCE conducts regular activities and special initiatives throughout the academic year to engage students in community service and social development.",
          },
        ],
      },
    ],
  },
  "placements": {
    label: "Placements",
    path: "/placements",
    groups: [
      {
        label: "Placements",
        slots: [
          {
            id: "placements",
            label: "Placements",
            kind: "line",
            default: "Placements",
          },
          {
            id: "1200-students-placed-200-recruiting",
            label: "1200+ students placed, 200+ recruiting companies.",
            kind: "line",
            default: "1200+ students placed, 200+ recruiting companies.",
          },
        ],
      },
      {
        label: "LINKS (6 items)",
        slots: [
          {
            id: "LINKS.0.blurb",
            label: "1. blurb - Placement statistics and highlights.",
            kind: "line",
            default: "Placement statistics and highlights.",
          },
          {
            id: "LINKS.0.label",
            label: "1. label - Overview",
            kind: "line",
            default: "Overview",
          },
          {
            id: "LINKS.1.blurb",
            label: "2. blurb - Companies that recruit from campus.",
            kind: "line",
            default: "Companies that recruit from campus.",
          },
          {
            id: "LINKS.1.label",
            label: "2. label - Our Recruiters",
            kind: "line",
            default: "Our Recruiters",
          },
          {
            id: "LINKS.2.blurb",
            label: "3. blurb - Year-wise placement records.",
            kind: "line",
            default: "Year-wise placement records.",
          },
          {
            id: "LINKS.2.label",
            label: "3. label - Placement Record",
            kind: "line",
            default: "Placement Record",
          },
          {
            id: "LINKS.3.blurb",
            label: "4. blurb - Pre-placement training programmes.",
            kind: "line",
            default: "Pre-placement training programmes.",
          },
          {
            id: "LINKS.3.label",
            label: "4. label - Trainings",
            kind: "line",
            default: "Trainings",
          },
          {
            id: "LINKS.4.blurb",
            label: "5. blurb - Internship opportunities and partners.",
            kind: "line",
            default: "Internship opportunities and partners.",
          },
          {
            id: "LINKS.4.label",
            label: "5. label - Internships",
            kind: "line",
            default: "Internships",
          },
          {
            id: "LINKS.5.blurb",
            label: "6. blurb - Industry memoranda of understanding.",
            kind: "line",
            default: "Industry memoranda of understanding.",
          },
          {
            id: "LINKS.5.label",
            label: "6. label - MoUs",
            kind: "line",
            default: "MoUs",
          },
        ],
      },
    ],
  },
  "placements.internships": {
    label: "Placements -> Internships",
    path: "/placements/internships",
    groups: [
      {
        label: "Internships",
        slots: [
          {
            id: "internships",
            label: "Internships",
            kind: "line",
            default: "Internships",
          },
          {
            id: "placements-career-development",
            label: "Placements & Career Development",
            kind: "line",
            default: "Placements & Career Development",
          },
        ],
      },
      {
        label: "Internships",
        slots: [
          {
            id: "internships-2",
            label: "Internships",
            kind: "line",
            default: "Internships",
          },
          {
            id: "at-k-s-r-m",
            label: "At K.S.R.M. College of Engineering, internships provide valu...",
            kind: "paragraph",
            default: "At K.S.R.M. College of Engineering, internships provide valuable opportunities to bridge the gap between classroom learning and industry practice. Through strategic partnerships with leading organizations, we facilitate meaningful internship experiences.",
          },
          {
            id: "our-internship-programs-offer-students",
            label: "Our internship programs offer students exposure to real-worl...",
            kind: "paragraph",
            default: "Our internship programs offer students exposure to real-world challenges, industry tools, professional environments, and project-based learning across diverse domains including Software Development, AI & ML, Data Science, Cloud Computing, and Core Engineering.",
          },
          {
            id: "key-highlights",
            label: "Key Highlights",
            kind: "line",
            default: "Key Highlights",
          },
        ],
      },
    ],
  },
  "placements.mous": {
    label: "Placements -> MoUs",
    path: "/placements/mous",
    groups: [
      {
        label: "MoUs",
        slots: [
          {
            id: "mous",
            label: "MoUs",
            kind: "line",
            default: "MoUs",
          },
          {
            id: "placements-career-development",
            label: "Placements & Career Development",
            kind: "line",
            default: "Placements & Career Development",
          },
        ],
      },
      {
        label: "Industry Collaborations & Memoranda of Understan",
        slots: [
          {
            id: "industry-collaborations-memoranda-of-understandi",
            label: "Industry Collaborations & Memoranda of Understanding",
            kind: "line",
            default: "Industry Collaborations & Memoranda of Understanding",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering believes that strong industr...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering believes that strong industry-academia collaboration is essential for preparing students to meet the evolving demands of the global workforce. Through strategic partnerships and MoUs with leading technology companies, the institution has created pathways for skill development, certifications, internships, and career opportunities.",
          },
        ],
      },
      {
        label: "Major Industry & Technology Partners",
        slots: [
          {
            id: "major-industry-technology-partners",
            label: "Major Industry & Technology Partners",
            kind: "line",
            default: "Major Industry & Technology Partners",
          },
          {
            id: "ksrmce-actively-collaborates-with-leading",
            label: "KSRMCE actively collaborates with leading organizations incl...",
            kind: "paragraph",
            default: "KSRMCE actively collaborates with leading organizations including: ServiceNow University Program, Cisco Networking Academy, Oracle Academy, AWS Academy, Salesforce Academic Alliance, Infosys Springboard, IBM Career Education Program, Snowflake Academic Program, and SAP University Alliances.",
          },
        ],
      },
      {
        label: "Impact of Our MoUs",
        slots: [
          {
            id: "impact-of-our-mous",
            label: "Impact of Our MoUs",
            kind: "line",
            default: "Impact of Our MoUs",
          },
          {
            id: "the-institution-s-industry-partnerships",
            label: "The institution's industry partnerships have enabled student...",
            kind: "line",
            default: "The institution's industry partnerships have enabled students to:",
          },
          {
            id: "at-ksrmce-industry-collaborations-are",
            label: "At KSRMCE, industry collaborations are not limited to formal...",
            kind: "paragraph",
            default: "At KSRMCE, industry collaborations are not limited to formal agreements; they are active partnerships that create meaningful learning experiences, foster innovation, and empower students to achieve professional excellence in a competitive global environment.",
          },
        ],
      },
      {
        label: "partnerTable (8 items)",
        slots: [
          {
            id: "partnerTable.0.cert",
            label: "1. cert - CSA/CAD",
            kind: "line",
            default: "CSA/CAD",
          },
          {
            id: "partnerTable.0.name",
            label: "1. name - ServiceNow",
            kind: "line",
            default: "ServiceNow",
          },
          {
            id: "partnerTable.1.cert",
            label: "2. cert - NetAcad",
            kind: "line",
            default: "NetAcad",
          },
          {
            id: "partnerTable.1.name",
            label: "2. name - Cisco",
            kind: "line",
            default: "Cisco",
          },
          {
            id: "partnerTable.2.cert",
            label: "3. cert - Oracle Academy",
            kind: "line",
            default: "Oracle Academy",
          },
          {
            id: "partnerTable.2.name",
            label: "3. name - Oracle",
            kind: "line",
            default: "Oracle",
          },
          {
            id: "partnerTable.3.cert",
            label: "4. cert - AWS Academy",
            kind: "line",
            default: "AWS Academy",
          },
          {
            id: "partnerTable.3.name",
            label: "4. name - AWS",
            kind: "line",
            default: "AWS",
          },
          {
            id: "partnerTable.4.cert",
            label: "5. cert - Superbadges",
            kind: "line",
            default: "Superbadges",
          },
          {
            id: "partnerTable.4.name",
            label: "5. name - Salesforce",
            kind: "line",
            default: "Salesforce",
          },
          {
            id: "partnerTable.5.cert",
            label: "6. cert - AIML Programs",
            kind: "line",
            default: "AIML Programs",
          },
          {
            id: "partnerTable.5.name",
            label: "6. name - IBM",
            kind: "line",
            default: "IBM",
          },
          {
            id: "partnerTable.6.cert",
            label: "7. cert - Courses",
            kind: "line",
            default: "Courses",
          },
          {
            id: "partnerTable.6.name",
            label: "7. name - Infosys Springboard",
            kind: "line",
            default: "Infosys Springboard",
          },
          {
            id: "partnerTable.7.cert",
            label: "8. cert - SnowPro Core",
            kind: "line",
            default: "SnowPro Core",
          },
          {
            id: "partnerTable.7.name",
            label: "8. name - Snowflake",
            kind: "line",
            default: "Snowflake",
          },
        ],
      },
    ],
  },
  "placements.overview": {
    label: "Placements -> Overview",
    path: "/placements/overview",
    groups: [
      {
        label: "Placements & Training",
        slots: [
          {
            id: "placements-training",
            label: "Placements & Training",
            kind: "line",
            default: "Placements & Training",
          },
          {
            id: "career-development-training-and-placement",
            label: "Career Development & Training and Placement Cell",
            kind: "line",
            default: "Career Development & Training and Placement Cell",
          },
        ],
      },
      {
        label: "Career Development & Training and Placement Cell",
        slots: [
          {
            id: "career-development-training-and-placement-2",
            label: "Career Development & Training and Placement Cell",
            kind: "line",
            default: "Career Development & Training and Placement Cell",
          },
          {
            id: "the-career-development-and-training",
            label: "The Career Development and Training & Placement Cell at K.S....",
            kind: "paragraph",
            default: "The Career Development and Training & Placement Cell at K.S.R.M. College of Engineering serves as a strategic bridge between academia and industry, fostering a culture of excellence, innovation, and career preparedness. The Cell is committed to empowering students with the knowledge, skills, and professional competencies required to thrive in a rapidly evolving global workforce.",
          },
          {
            id: "through-a-comprehensive-ecosystem-comprising",
            label: "Through a comprehensive ecosystem comprising skill developme...",
            kind: "paragraph",
            default: "Through a comprehensive ecosystem comprising skill development programs, industry certifications, internships, career guidance, and placement assistance, the Cell ensures that students are well-prepared to meet industry expectations and pursue successful careers. The Centre actively collaborates with leading organizations, technology partners, alumni, and industry experts to create meaningful opportunities for students across diverse domains.",
          },
        ],
      },
      {
        label: "Objectives of the Career Development Centre",
        slots: [
          {
            id: "objectives-of-the-career-development",
            label: "Objectives of the Career Development Centre",
            kind: "line",
            default: "Objectives of the Career Development Centre",
          },
        ],
      },
      {
        label: "Our Leadership Team",
        slots: [
          {
            id: "our-leadership-team",
            label: "Our Leadership Team",
            kind: "line",
            default: "Our Leadership Team",
          },
          {
            id: "mr-venugopal-marella",
            label: "Mr. Venugopal Marella",
            kind: "line",
            default: "Mr. Venugopal Marella",
          },
          {
            id: "dean-industry-relations",
            label: "Dean – Industry Relations",
            kind: "line",
            default: "Dean – Industry Relations",
          },
          {
            id: "mr-venugopal-marella-plays-a",
            label: "Mr. Venugopal Marella plays a pivotal role in coordinating c...",
            kind: "paragraph",
            default: "Mr. Venugopal Marella plays a pivotal role in coordinating campus recruitment activities and strengthening relationships with industry partners.",
          },
          {
            id: "our-commitment",
            label: "Our Commitment",
            kind: "line",
            default: "Our Commitment",
          },
          {
            id: "together-the-training-placement-team",
            label: "Together, the Training & Placement Team is committed to fost...",
            kind: "paragraph",
            default: "Together, the Training & Placement Team is committed to fostering a culture of excellence, employability, innovation, and lifelong learning.",
          },
        ],
      },
      {
        label: "objectives (5 items)",
        slots: [
          {
            id: "objectives.0.text",
            label: "1. text - To enhance students' employability through i...",
            kind: "paragraph",
            default: "To enhance students' employability through industry-relevant skill development, certifications, and career readiness programs.",
          },
          {
            id: "objectives.1.text",
            label: "2. text - To facilitate career planning, guidance, and...",
            kind: "paragraph",
            default: "To facilitate career planning, guidance, and exploration for diverse professional pathways.",
          },
          {
            id: "objectives.2.text",
            label: "3. text - To increase internship and placement opportu...",
            kind: "paragraph",
            default: "To increase internship and placement opportunities through strong industry partnerships and collaborations.",
          },
          {
            id: "objectives.3.text",
            label: "4. text - To promote entrepreneurship, innovation, and...",
            kind: "line",
            default: "To promote entrepreneurship, innovation, and leadership among students.",
          },
          {
            id: "objectives.4.text",
            label: "5. text - To support higher education aspirations and ...",
            kind: "paragraph",
            default: "To support higher education aspirations and foster a culture of lifelong learning and professional growth.",
          },
        ],
      },
    ],
  },
  "placements.record": {
    label: "Placements -> Placement Record",
    path: "/placements/placements-record",
    groups: [
      {
        label: "Placements Record",
        slots: [
          {
            id: "placements-record",
            label: "Placements Record",
            kind: "line",
            default: "Placements Record",
          },
          {
            id: "placements-career-development",
            label: "Placements & Career Development",
            kind: "line",
            default: "Placements & Career Development",
          },
        ],
      },
      {
        label: "Placements Record",
        slots: [
          {
            id: "placements-record-2",
            label: "Placements Record",
            kind: "line",
            default: "Placements Record",
          },
        ],
      },
      {
        label: "Our Placed Students",
        slots: [
          {
            id: "our-placed-students",
            label: "Our Placed Students",
            kind: "line",
            default: "Our Placed Students",
          },
        ],
      },
    ],
  },
  "placements.recruiters": {
    label: "Placements -> Our Recruiters",
    path: "/placements/our-recruiters",
    groups: [
      {
        label: "Our Recruiters",
        slots: [
          {
            id: "our-recruiters",
            label: "Our Recruiters",
            kind: "line",
            default: "Our Recruiters",
          },
          {
            id: "placements-career-development",
            label: "Placements & Career Development",
            kind: "line",
            default: "Placements & Career Development",
          },
        ],
      },
      {
        label: "Our Recruiters",
        slots: [
          {
            id: "our-recruiters-2",
            label: "Our Recruiters",
            kind: "line",
            default: "Our Recruiters",
          },
        ],
      },
      {
        label: "Recruited by Top Companies",
        slots: [
          {
            id: "recruited-by-top-companies",
            label: "Recruited by Top Companies",
            kind: "line",
            default: "Recruited by Top Companies",
          },
        ],
      },
    ],
  },
  "placements.trainings": {
    label: "Placements -> Trainings",
    path: "/placements/trainings",
    groups: [
      {
        label: "Trainings",
        slots: [
          {
            id: "trainings",
            label: "Trainings",
            kind: "line",
            default: "Trainings",
          },
          {
            id: "placements-career-development",
            label: "Placements & Career Development",
            kind: "line",
            default: "Placements & Career Development",
          },
        ],
      },
      {
        label: "Trainings",
        slots: [
          {
            id: "trainings-2",
            label: "Trainings",
            kind: "line",
            default: "Trainings",
          },
          {
            id: "at-k-s-r-m",
            label: "At K.S.R.M. College of Engineering, training is not viewed a...",
            kind: "paragraph",
            default: "At K.S.R.M. College of Engineering, training is not viewed as a standalone activity but as a strategic and continuous process designed to nurture talent, build competencies, and enhance employability. The framework is built on a systematic approach that integrates assessment, skill development, practical application, industry exposure, certifications, internships, and placement readiness. Through trainings, students are empowered to develop the knowledge, skills, attitude, and professional competencies required to excel in a dynamic and competitive global workforce.",
          },
        ],
      },
    ],
  },
  "research": {
    label: "Research",
    path: "/research",
    groups: [
      {
        label: "Page",
        slots: [
          {
            id: "research-excellence",
            label: "🔬 Research Excellence",
            kind: "line",
            default: "🔬 Research Excellence",
          },
        ],
      },
      {
        label: "Research & Development Cell (RDC)",
        slots: [
          {
            id: "research-development-cell-rdc",
            label: "Research & Development Cell (RDC)",
            kind: "line",
            default: "Research & Development Cell (RDC)",
          },
          {
            id: "advancing-knowledge-through-research-innovation",
            label: "Advancing Knowledge Through Research & Innovation",
            kind: "line",
            default: "Advancing Knowledge Through Research & Innovation",
          },
          {
            id: "the-research-and-development-cell",
            label: "The Research and Development Cell (RDC) of KSRMCE is committ...",
            kind: "paragraph",
            default: "The Research and Development Cell (RDC) of KSRMCE is committed to building a robust research ecosystem that fosters innovation, industry-academia collaboration, and ethical research practices among faculty and students.",
          },
        ],
      },
      {
        label: "About the Research & Development Cell",
        slots: [
          {
            id: "about-the-research-development-cell",
            label: "About the Research & Development Cell",
            kind: "line",
            default: "About the Research & Development Cell",
          },
          {
            id: "the-research-and-development-cell-2",
            label: "The Research and Development Cell (RDC) of KSRMCE facilitate...",
            kind: "paragraph",
            default: "The Research and Development Cell (RDC) of KSRMCE facilitates and encourages the research culture among faculty and students. The establishment of the R&D Cell is to develop and strengthen the research environment in the departments and to align it with the educational policies of India. The RDC provides a favorable environment for productive research, industrial and institutional collaborations, and mobilizes resources and grants. The college follows the research mandate by various National Missions, SDGs, and the Start-up India initiative leading to a Self-Reliant India (Atma-Nirbhar Bharat).",
          },
          {
            id: "rdc-encourages-faculty-to-conceive",
            label: "RDC encourages faculty to conceive ideas through enhanced in...",
            kind: "paragraph",
            default: "RDC encourages faculty to conceive ideas through enhanced industry-academia interactions and prepare research proposals for funding from various agencies. It organizes events like capacity-building programs and research theme-based workshops and internships that motivate students, scholars, and faculty to participate actively in ideation and innovative research in emerging areas.",
          },
          {
            id: "rdc-ensures-that-researchers-understand",
            label: "RDC ensures that researchers understand the importance of in...",
            kind: "paragraph",
            default: "RDC ensures that researchers understand the importance of integrity and ethics, comply with ethical codes of research, and follow publishing practices at institutional, national, and global levels. All papers undergo standard plagiarism checks, and necessary software is made available for all researchers.",
          },
        ],
      },
      {
        label: "📚 Research Publications",
        slots: [
          {
            id: "research-publications",
            label: "📚 Research Publications",
            kind: "line",
            default: "📚 Research Publications",
          },
          {
            id: "publications-projects-and-patents-from",
            label: "Publications, projects and patents from across all departmen...",
            kind: "line",
            default: "Publications, projects and patents from across all departments.",
          },
          {
            id: "loading-research-records",
            label: "Loading research records...",
            kind: "line",
            default: "Loading research records...",
          },
        ],
      },
      {
        label: "🤖 Innovation & Student Projects",
        slots: [
          {
            id: "innovation-student-projects",
            label: "🤖 Innovation & Student Projects",
            kind: "line",
            default: "🤖 Innovation & Student Projects",
          },
        ],
      },
      {
        label: "🎬 Research Videos",
        slots: [
          {
            id: "research-videos",
            label: "🎬 Research Videos",
            kind: "line",
            default: "🎬 Research Videos",
          },
        ],
      },
      {
        label: "Vision & Mission",
        slots: [
          {
            id: "vision-mission",
            label: "Vision & Mission",
            kind: "line",
            default: "Vision & Mission",
          },
          {
            id: "vision",
            label: "🎯 Vision",
            kind: "line",
            default: "🎯 Vision",
          },
          {
            id: "to-establish-a-robust-mechanism",
            label: "To establish a robust mechanism for developing and strengthe...",
            kind: "paragraph",
            default: "To establish a robust mechanism for developing and strengthening the research ecosystem of the institution.",
          },
          {
            id: "our-missions",
            label: "🚀 Our Missions",
            kind: "line",
            default: "🚀 Our Missions",
          },
        ],
      },
      {
        label: "📋 Policies & Guidelines",
        slots: [
          {
            id: "policies-guidelines",
            label: "📋 Policies & Guidelines",
            kind: "line",
            default: "📋 Policies & Guidelines",
          },
          {
            id: "additional-resources-documents",
            label: "📥 Additional Resources & Documents",
            kind: "line",
            default: "📥 Additional Resources & Documents",
          },
        ],
      },
      {
        label: "Contact RDC",
        slots: [
          {
            id: "contact-rdc",
            label: "Contact RDC",
            kind: "line",
            default: "Contact RDC",
          },
          {
            id: "dr-m-venkatanarayana",
            label: "Dr. M. Venkatanarayana",
            kind: "line",
            default: "Dr. M. Venkatanarayana",
          },
          {
            id: "dean-research-development-cell",
            label: "Dean, Research & Development Cell",
            kind: "line",
            default: "Dean, Research & Development Cell",
          },
          {
            id: "professor-electronics-communication-engineering",
            label: "Professor, Electronics & Communication Engineering",
            kind: "line",
            default: "Professor, Electronics & Communication Engineering",
          },
        ],
      },
      {
        label: "committee (9 items)",
        slots: [
          {
            id: "committee.0.dept",
            label: "1. dept - Administration",
            kind: "line",
            default: "Administration",
          },
          {
            id: "committee.0.designation",
            label: "1. designation - Vice Chairman",
            kind: "line",
            default: "Vice Chairman",
          },
          {
            id: "committee.0.name",
            label: "1. name - Sri K. Madan Mohan Reddy",
            kind: "line",
            default: "Sri K. Madan Mohan Reddy",
          },
          {
            id: "committee.1.dept",
            label: "2. dept - Administration",
            kind: "line",
            default: "Administration",
          },
          {
            id: "committee.1.designation",
            label: "2. designation - Managing Director",
            kind: "line",
            default: "Managing Director",
          },
          {
            id: "committee.1.name",
            label: "2. name - Dr. K. Chandra Obul Reddy",
            kind: "line",
            default: "Dr. K. Chandra Obul Reddy",
          },
          {
            id: "committee.2.dept",
            label: "3. dept - Academic Administration",
            kind: "line",
            default: "Academic Administration",
          },
          {
            id: "committee.2.designation",
            label: "3. designation - Principal",
            kind: "line",
            default: "Principal",
          },
          {
            id: "committee.2.name",
            label: "3. name - Dr. T. Nageswara Prasad",
            kind: "line",
            default: "Dr. T. Nageswara Prasad",
          },
          {
            id: "committee.3.dept",
            label: "4. dept - Electronics & Communication Engineering",
            kind: "line",
            default: "Electronics & Communication Engineering",
          },
          {
            id: "committee.3.designation",
            label: "4. designation - Professor, ECE & Dean, R&D Cell",
            kind: "line",
            default: "Professor, ECE & Dean, R&D Cell",
          },
          {
            id: "committee.3.name",
            label: "4. name - Dr. M. Venkatanarayana",
            kind: "line",
            default: "Dr. M. Venkatanarayana",
          },
          {
            id: "committee.4.dept",
            label: "5. dept - Computer Science & Engineering",
            kind: "line",
            default: "Computer Science & Engineering",
          },
          {
            id: "committee.4.designation",
            label: "5. designation - Head of Department",
            kind: "line",
            default: "Head of Department",
          },
          {
            id: "committee.4.name",
            label: "5. name - Dr. P. Venkata Kishore",
            kind: "line",
            default: "Dr. P. Venkata Kishore",
          },
          {
            id: "committee.5.dept",
            label: "6. dept - Electronics & Communication Engineering",
            kind: "line",
            default: "Electronics & Communication Engineering",
          },
          {
            id: "committee.5.designation",
            label: "6. designation - Head of Department",
            kind: "line",
            default: "Head of Department",
          },
          {
            id: "committee.5.name",
            label: "6. name - Dr. B. Bhaskar Reddy",
            kind: "line",
            default: "Dr. B. Bhaskar Reddy",
          },
          {
            id: "committee.6.dept",
            label: "7. dept - Civil Engineering",
            kind: "line",
            default: "Civil Engineering",
          },
          {
            id: "committee.6.designation",
            label: "7. designation - Head of Department",
            kind: "line",
            default: "Head of Department",
          },
          {
            id: "committee.6.name",
            label: "7. name - Dr. G. Chennakesava Reddy",
            kind: "line",
            default: "Dr. G. Chennakesava Reddy",
          },
          {
            id: "committee.7.dept",
            label: "8. dept - Electrical & Electronics Engineering",
            kind: "line",
            default: "Electrical & Electronics Engineering",
          },
          {
            id: "committee.7.designation",
            label: "8. designation - Head of Department",
            kind: "line",
            default: "Head of Department",
          },
          {
            id: "committee.7.name",
            label: "8. name - Dr. A. Sudhakar",
            kind: "line",
            default: "Dr. A. Sudhakar",
          },
          {
            id: "committee.8.dept",
            label: "9. dept - Mechanical Engineering",
            kind: "line",
            default: "Mechanical Engineering",
          },
          {
            id: "committee.8.designation",
            label: "9. designation - Head of Department",
            kind: "line",
            default: "Head of Department",
          },
          {
            id: "committee.8.name",
            label: "9. name - Dr. D. Ravikanth",
            kind: "line",
            default: "Dr. D. Ravikanth",
          },
        ],
      },
      {
        label: "policies (7 items)",
        slots: [
        ],
      },
      {
        label: "additionalDocs (4 items)",
        slots: [
        ],
      },
      {
        label: "tabs (7 items)",
        slots: [
          {
            id: "tabs.0.label",
            label: "1. label - 📖 About RDC",
            kind: "line",
            default: "📖 About RDC",
          },
          {
            id: "tabs.1.label",
            label: "2. label - 📚 Publications",
            kind: "line",
            default: "📚 Publications",
          },
          {
            id: "tabs.2.label",
            label: "3. label - 🎬 Videos & Documents",
            kind: "line",
            default: "🎬 Videos & Documents",
          },
          {
            id: "tabs.3.label",
            label: "4. label - 🎯 Vision & Mission",
            kind: "line",
            default: "🎯 Vision & Mission",
          },
          {
            id: "tabs.4.label",
            label: "5. label - 👥 Advisory Committee",
            kind: "line",
            default: "👥 Advisory Committee",
          },
          {
            id: "tabs.5.label",
            label: "6. label - 📋 Policies & Guidelines",
            kind: "line",
            default: "📋 Policies & Guidelines",
          },
          {
            id: "tabs.6.label",
            label: "7. label - 📞 Contact",
            kind: "line",
            default: "📞 Contact",
          },
        ],
      },
    ],
  },
  "sports": {
    label: "Sports",
    path: "/campus-life/sports",
    groups: [
      {
        label: "Sports",
        slots: [
          {
            id: "sports",
            label: "Sports",
            kind: "line",
            default: "Sports",
          },
          {
            id: "excellence-through-athletic-pursuits",
            label: "Excellence Through Athletic Pursuits",
            kind: "line",
            default: "Excellence Through Athletic Pursuits",
          },
          {
            id: "sports-at-k-s-r",
            label: "Sports at K.S.R.M. College of Engineering is an integral par...",
            kind: "paragraph",
            default: "Sports at K.S.R.M. College of Engineering is an integral part of campus life, promoting physical fitness, team spirit, and competitive excellence. With modern facilities and dedicated coaching staff, our college encourages students to participate in both indoor and outdoor sports, fostering holistic development.",
          },
        ],
      },
      {
        label: "Sports Arena Tours",
        slots: [
          {
            id: "sports-arena-tours",
            label: "Sports Arena Tours",
            kind: "line",
            default: "Sports Arena Tours",
          },
        ],
      },
      {
        label: "Sports Facilities",
        slots: [
          {
            id: "sports-facilities",
            label: "Sports Facilities",
            kind: "line",
            default: "Sports Facilities",
          },
        ],
      },
      {
        label: "Achievements",
        slots: [
          {
            id: "achievements",
            label: "Achievements",
            kind: "line",
            default: "Achievements",
          },
        ],
      },
      {
        label: "Upcoming Events",
        slots: [
          {
            id: "upcoming-events",
            label: "Upcoming Events",
            kind: "line",
            default: "Upcoming Events",
          },
          {
            id: "dr-sports-coordinator",
            label: "Dr. [Sports Coordinator]",
            kind: "line",
            default: "Dr. [Sports Coordinator]",
          },
          {
            id: "sports-coordinator",
            label: "Sports Coordinator",
            kind: "line",
            default: "Sports Coordinator",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
      {
        label: "facilities (7 items)",
        slots: [
          {
            id: "facilities.0.desc",
            label: "1. desc - Full-size international basketball court wit...",
            kind: "line",
            default: "Full-size international basketball court with professional lighting and seating.",
          },
          {
            id: "facilities.0.title",
            label: "1. title - Basketball Court",
            kind: "line",
            default: "Basketball Court",
          },
          {
            id: "facilities.1.desc",
            label: "2. desc - Four all-weather tennis courts with professi...",
            kind: "line",
            default: "Four all-weather tennis courts with professional surface and lighting.",
          },
          {
            id: "facilities.1.title",
            label: "2. title - Tennis Courts",
            kind: "line",
            default: "Tennis Courts",
          },
          {
            id: "facilities.2.desc",
            label: "3. desc - Full-size football pitch with natural grass,...",
            kind: "line",
            default: "Full-size football pitch with natural grass, lighting, and spectator stand.",
          },
          {
            id: "facilities.2.title",
            label: "3. title - Football Ground",
            kind: "line",
            default: "Football Ground",
          },
          {
            id: "facilities.3.desc",
            label: "4. desc - International standard cricket ground with p...",
            kind: "line",
            default: "International standard cricket ground with practice nets and pavilion.",
          },
          {
            id: "facilities.3.title",
            label: "4. title - Cricket Ground",
            kind: "line",
            default: "Cricket Ground",
          },
          {
            id: "facilities.4.desc",
            label: "5. desc - Air-conditioned badminton courts with profes...",
            kind: "line",
            default: "Air-conditioned badminton courts with professional flooring and lighting.",
          },
          {
            id: "facilities.4.title",
            label: "5. title - Badminton Hall",
            kind: "line",
            default: "Badminton Hall",
          },
          {
            id: "facilities.5.desc",
            label: "6. desc - State-of-the-art gymnasium with cardio, stre...",
            kind: "line",
            default: "State-of-the-art gymnasium with cardio, strength training, and CrossFit equipment.",
          },
          {
            id: "facilities.5.title",
            label: "6. title - Gymnasium",
            kind: "line",
            default: "Gymnasium",
          },
          {
            id: "facilities.6.desc",
            label: "7. desc - Modern table tennis facility with 8 professi...",
            kind: "line",
            default: "Modern table tennis facility with 8 professional tables.",
          },
          {
            id: "facilities.6.title",
            label: "7. title - Table Tennis Hall",
            kind: "line",
            default: "Table Tennis Hall",
          },
        ],
      },
      {
        label: "achievements (6 items)",
        slots: [
          {
            id: "achievements.0.level",
            label: "1. level - 🏆 State Level",
            kind: "line",
            default: "🏆 State Level",
          },
          {
            id: "achievements.0.result",
            label: "1. result - Winners (Men'''s & Women'''s)",
            kind: "line",
            default: "Winners (Men'''s & Women'''s)",
          },
          {
            id: "achievements.0.title",
            label: "1. title - Inter-College Basketball Tournament",
            kind: "line",
            default: "Inter-College Basketball Tournament",
          },
          {
            id: "achievements.1.level",
            label: "2. level - 🥇 National Level",
            kind: "line",
            default: "🥇 National Level",
          },
          {
            id: "achievements.1.result",
            label: "2. result - Runners-up (Men'''s)",
            kind: "line",
            default: "Runners-up (Men'''s)",
          },
          {
            id: "achievements.1.title",
            label: "2. title - All-India Engineering Games Cricket",
            kind: "line",
            default: "All-India Engineering Games Cricket",
          },
          {
            id: "achievements.2.level",
            label: "3. level - 🏅 University Level",
            kind: "line",
            default: "🏅 University Level",
          },
          {
            id: "achievements.2.result",
            label: "3. result - Overall Champions",
            kind: "line",
            default: "Overall Champions",
          },
          {
            id: "achievements.2.title",
            label: "3. title - JNTUA Sports Championships",
            kind: "line",
            default: "JNTUA Sports Championships",
          },
          {
            id: "achievements.3.level",
            label: "4. level - 🏆 State Level",
            kind: "line",
            default: "🏆 State Level",
          },
          {
            id: "achievements.3.result",
            label: "4. result - Top 3 Finishers (10K & 21K)",
            kind: "line",
            default: "Top 3 Finishers (10K & 21K)",
          },
          {
            id: "achievements.3.title",
            label: "4. title - Marathon Championship",
            kind: "line",
            default: "Marathon Championship",
          },
          {
            id: "achievements.4.level",
            label: "5. level - 🥇 National Level",
            kind: "line",
            default: "🥇 National Level",
          },
          {
            id: "achievements.4.result",
            label: "5. result - Semi-finalists (Doubles)",
            kind: "line",
            default: "Semi-finalists (Doubles)",
          },
          {
            id: "achievements.4.title",
            label: "5. title - National Badminton Championship",
            kind: "line",
            default: "National Badminton Championship",
          },
          {
            id: "achievements.5.level",
            label: "6. level - 🏆 State Level",
            kind: "line",
            default: "🏆 State Level",
          },
          {
            id: "achievements.5.result",
            label: "6. result - Winners (Women'''s)",
            kind: "line",
            default: "Winners (Women'''s)",
          },
          {
            id: "achievements.5.title",
            label: "6. title - Volleyball Tournament",
            kind: "line",
            default: "Volleyball Tournament",
          },
        ],
      },
      {
        label: "achievementImages (3 items)",
        slots: [
          {
            id: "achievementImages.0.caption",
            label: "1. caption - Volleyball - Team sport excellence",
            kind: "line",
            default: "Volleyball - Team sport excellence",
          },
          {
            id: "achievementImages.1.caption",
            label: "2. caption - Indoor games - Badminton facility",
            kind: "line",
            default: "Indoor games - Badminton facility",
          },
          {
            id: "achievementImages.2.caption",
            label: "3. caption - Basketball court - Outdoor sports",
            kind: "line",
            default: "Basketball court - Outdoor sports",
          },
        ],
      },
      {
        label: "upcomingEvents (3 items)",
        slots: [
          {
            id: "upcomingEvents.0.title",
            label: "1. title - Inter-Class Football Tournament",
            kind: "line",
            default: "Inter-Class Football Tournament",
          },
          {
            id: "upcomingEvents.1.title",
            label: "2. title - Summer Sports Fest",
            kind: "line",
            default: "Summer Sports Fest",
          },
          {
            id: "upcomingEvents.2.title",
            label: "3. title - Annual Marathon",
            kind: "line",
            default: "Annual Marathon",
          },
        ],
      },
    ],
  },
  "startup-cell": {
    label: "Startup Cell",
    path: "/campus-life/startup-cell",
    groups: [
      {
        label: "Innovation & Startup Cell",
        slots: [
          {
            id: "innovation-startup-cell",
            label: "Innovation & Startup Cell",
            kind: "line",
            default: "Innovation & Startup Cell",
          },
          {
            id: "fostering-entrepreneurship-innovation",
            label: "Fostering Entrepreneurship & Innovation",
            kind: "line",
            default: "Fostering Entrepreneurship & Innovation",
          },
          {
            id: "the-ksrmce-innovation-startup-cell",
            label: "The KSRMCE Innovation & Startup Cell operates under the Nati...",
            kind: "paragraph",
            default: "The KSRMCE Innovation & Startup Cell operates under the National Innovation and Startup Policy (NISP), fostering entrepreneurship and innovation among students and faculty. The cell mentors aspiring entrepreneurs, supports startup ideas, and aligns with the AP State Innovation and Startup Policy, creating an ecosystem for transforming ideas into viable businesses.",
          },
        ],
      },
      {
        label: "Committee Members",
        slots: [
          {
            id: "committee-members",
            label: "Committee Members",
            kind: "line",
            default: "Committee Members",
          },
        ],
      },
      {
        label: "Our Objectives",
        slots: [
          {
            id: "our-objectives",
            label: "Our Objectives",
            kind: "line",
            default: "Our Objectives",
          },
        ],
      },
      {
        label: "committee (7 items)",
        slots: [
          {
            id: "committee.0.focus",
            label: "1. focus - Administration",
            kind: "line",
            default: "Administration",
          },
          {
            id: "committee.1.focus",
            label: "2. focus - Electronics & Communication",
            kind: "line",
            default: "Electronics & Communication",
          },
          {
            id: "committee.2.focus",
            label: "3. focus - Computer Science",
            kind: "line",
            default: "Computer Science",
          },
          {
            id: "committee.3.focus",
            label: "4. focus - Electronics & Communication",
            kind: "line",
            default: "Electronics & Communication",
          },
          {
            id: "committee.4.focus",
            label: "5. focus - Mechanical Engineering",
            kind: "line",
            default: "Mechanical Engineering",
          },
          {
            id: "committee.5.focus",
            label: "6. focus - Electrical & Electronics",
            kind: "line",
            default: "Electrical & Electronics",
          },
          {
            id: "committee.6.focus",
            label: "7. focus - Computer Science",
            kind: "line",
            default: "Computer Science",
          },
        ],
      },
    ],
  },
  "syllabus": {
    label: "Syllabus",
    path: "/academics/syllabus",
    groups: [
      {
        label: "Syllabus",
        slots: [
          {
            id: "syllabus",
            label: "Syllabus",
            kind: "line",
            default: "Regulations and Syllabi",
          },
          {
            id: "regulation-wise-syllabus-for-all",
            label: "Regulation-wise syllabus for all programmes",
            kind: "line",
            default: "Regulation-wise syllabus for all programmes",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering follows the academic syllabu...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering follows the academic syllabus prescribed by Jawaharlal Nehru Technological University Anantapur (JNTUA). Detailed regulation-wise syllabi are available for download below for all B.Tech, M.Tech and MBA programmes. The syllabi are designed to meet NBA accreditation standards and equip students with industry-relevant knowledge and skills.",
          },
        ],
      },
      {
        label: "Download Syllabus by Programme",
        slots: [
          {
            id: "download-syllabus-by-programme",
            label: "Download Syllabus by Programme",
            kind: "line",
            default: "Download Syllabus by Programme",
          },
          {
            id: "for-regulation-wise-detailed-syllabus",
            label: "For regulation-wise detailed syllabus PDFs, visit the Academ...",
            kind: "paragraph",
            default: "For regulation-wise detailed syllabus PDFs, visit the Academics section or contact the respective department. Syllabi are issued by JNTUA and are subject to periodic updates. Please verify with the department for any recent amendments.",
          },
        ],
      },
    ],
  },
  "transport": {
    label: "Transport",
    path: "/campus-life/transport",
    groups: [
      {
        label: "Transport",
        slots: [
          {
            id: "transport",
            label: "Transport",
            kind: "line",
            default: "Transport",
          },
          {
            id: "safe-reliable-campus-connectivity",
            label: "Safe & Reliable Campus Connectivity",
            kind: "line",
            default: "Safe & Reliable Campus Connectivity",
          },
          {
            id: "k-s-r-m-college",
            label: "K.S.R.M. College of Engineering operates a comprehensive tra...",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering operates a comprehensive transport system with a modern fleet of buses covering major routes in and around Kadapa. Our transport facility ensures safe, comfortable, and timely commute for students and staff from various areas.",
          },
        ],
      },
      {
        label: "Bus Routes",
        slots: [
          {
            id: "bus-routes",
            label: "Bus Routes",
            kind: "line",
            default: "Bus Routes",
          },
        ],
      },
      {
        label: "Transport Rules",
        slots: [
          {
            id: "transport-rules",
            label: "Transport Rules",
            kind: "line",
            default: "Transport Rules",
          },
        ],
      },
      {
        label: "🚌 Bus Routes",
        slots: [
          {
            id: "bus-routes-2",
            label: "🚌 Bus Routes",
            kind: "line",
            default: "🚌 Bus Routes",
          },
          {
            id: "college-transport-connects-campus-to",
            label: "College transport connects campus to multiple towns, providi...",
            kind: "paragraph",
            default: "College transport connects campus to multiple towns, providing convenient connectivity for students and staff.",
          },
        ],
      },
      {
        label: "Bike Parking Facility",
        slots: [
          {
            id: "bike-parking-facility",
            label: "Bike Parking Facility",
            kind: "line",
            default: "Bike Parking Facility",
          },
          {
            id: "transport-officer",
            label: "Transport Officer",
            kind: "line",
            default: "Transport Officer",
          },
          {
            id: "phone",
            label: "Phone",
            kind: "line",
            default: "Phone",
          },
          {
            id: "email",
            label: "Email",
            kind: "line",
            default: "Email",
          },
        ],
      },
      {
        label: "stats (4 items)",
        slots: [
          {
            id: "stats.0.label",
            label: "1. label - Total Buses",
            kind: "line",
            default: "Total Buses",
          },
          {
            id: "stats.1.label",
            label: "2. label - Routes",
            kind: "line",
            default: "Routes",
          },
          {
            id: "stats.2.label",
            label: "3. label - Students",
            kind: "line",
            default: "Students",
          },
          {
            id: "stats.3.label",
            label: "4. label - KM/Day",
            kind: "line",
            default: "KM/Day",
          },
        ],
      },
      {
        label: "routes (8 items)",
        slots: [
          {
            id: "routes.0.from",
            label: "1. from - Kadapa Railway Station",
            kind: "line",
            default: "Kadapa Railway Station",
          },
          {
            id: "routes.0.via",
            label: "1. via - Clock Tower → Tirupati Road → KSRMCE Gate",
            kind: "line",
            default: "Clock Tower → Tirupati Road → KSRMCE Gate",
          },
          {
            id: "routes.1.from",
            label: "2. from - Giddapalem",
            kind: "line",
            default: "Giddapalem",
          },
          {
            id: "routes.1.via",
            label: "2. via - Ambapuram → Piler Road → KSRMCE Gate",
            kind: "line",
            default: "Ambapuram → Piler Road → KSRMCE Gate",
          },
          {
            id: "routes.2.from",
            label: "3. from - Srikalahasthi",
            kind: "line",
            default: "Srikalahasthi",
          },
          {
            id: "routes.2.via",
            label: "3. via - Hayathnagar → Chandragiri Road → KSRMCE Gate",
            kind: "line",
            default: "Hayathnagar → Chandragiri Road → KSRMCE Gate",
          },
          {
            id: "routes.3.from",
            label: "4. from - Tirupati",
            kind: "line",
            default: "Tirupati",
          },
          {
            id: "routes.3.via",
            label: "4. via - Arani → Kodur → KSRMCE Gate",
            kind: "line",
            default: "Arani → Kodur → KSRMCE Gate",
          },
          {
            id: "routes.4.from",
            label: "5. from - Naidupet",
            kind: "line",
            default: "Naidupet",
          },
          {
            id: "routes.4.via",
            label: "5. via - Proddatur → Chakrayapet → KSRMCE Gate",
            kind: "line",
            default: "Proddatur → Chakrayapet → KSRMCE Gate",
          },
          {
            id: "routes.5.from",
            label: "6. from - Rayachoti",
            kind: "line",
            default: "Rayachoti",
          },
          {
            id: "routes.5.via",
            label: "6. via - Jammalamadugu → Mydukur → KSRMCE Gate",
            kind: "line",
            default: "Jammalamadugu → Mydukur → KSRMCE Gate",
          },
          {
            id: "routes.6.from",
            label: "7. from - Chintachintala",
            kind: "line",
            default: "Chintachintala",
          },
          {
            id: "routes.6.via",
            label: "7. via - KSRMCE Gate",
            kind: "line",
            default: "KSRMCE Gate",
          },
          {
            id: "routes.7.from",
            label: "8. from - Palamaner",
            kind: "line",
            default: "Palamaner",
          },
          {
            id: "routes.7.via",
            label: "8. via - Madanapalle → Gangavalli → KSRMCE Gate",
            kind: "line",
            default: "Madanapalle → Gangavalli → KSRMCE Gate",
          },
        ],
      },
    ],
  },
  "industry-institute-interaction": {
    label: "Industry Institute Interaction",
    path: "/campus-life/industry-institute-interaction",
    groups: [
      {
        label: "Industry Institute Interaction",
        slots: [
          { id: "industry-institute-interaction", label: "Industry Institute Interaction", kind: "line", default: "Industry Institute Interaction" },
          { id: "academic-collaborations-with-industry", label: "Academic collaborations with industry", kind: "line", default: "Academic collaborations, MoUs and industry partnerships" },
        ],
      },
      {
        label: "About",
        slots: [
          { id: "about", label: "About", kind: "line", default: "About" },
          {
            id: "about-body",
            label: "About body",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering actively pursues academic collaborations with industry to strengthen teaching, research and student employability. These partnerships bring in guest lectures, internships, joint projects, certification programs and access to the latest tools and practices used in the field.",
          },
        ],
      },
    ],
  },
  "equal-opportunity-cell": {
    label: "Equal Opportunity Cell",
    path: "/campus-life/equal-opportunity-cell",
    groups: [
      {
        label: "Equal Opportunity Cell",
        slots: [
          { id: "equal-opportunity-cell", label: "Equal Opportunity Cell", kind: "line", default: "Equal Opportunity Cell" },
          { id: "ensuring-equity-and-inclusion", label: "Ensuring equity and inclusion", kind: "line", default: "Ensuring equity and inclusion for every student and staff member" },
        ],
      },
      {
        label: "About",
        slots: [
          { id: "about", label: "About", kind: "line", default: "About" },
          {
            id: "about-body",
            label: "About body",
            kind: "paragraph",
            default: "The Equal Opportunity Cell works to ensure that students and staff from all backgrounds - regardless of caste, gender, religion, disability or economic status - have equal access to the college's academic and campus life, and a channel to raise any concern about discrimination.",
          },
        ],
      },
    ],
  },
  "sedg-cell": {
    label: "SEDG Cell",
    path: "/campus-life/sedg-cell",
    groups: [
      {
        label: "SEDG Cell",
        slots: [
          { id: "socio-economically-disadvantaged-groups-cell", label: "Socio-Economically Disadvantaged Groups Cell", kind: "line", default: "Socio-Economically Disadvantaged Groups Cell (SEDG)" },
          { id: "support-for-socio-economically-disadvantaged", label: "Support for socio-economically disadvantaged students", kind: "line", default: "Support for socio-economically disadvantaged students" },
        ],
      },
      {
        label: "About",
        slots: [
          { id: "about", label: "About", kind: "line", default: "About" },
          {
            id: "about-body",
            label: "About body",
            kind: "paragraph",
            default: "The Socio-Economically Disadvantaged Groups (SEDG) Cell identifies and supports students from economically weaker sections and disadvantaged communities, helping them access scholarships, fee concessions and academic support so that financial hardship is not a barrier to their education.",
          },
        ],
      },
    ],
  },
  "facilities-for-differently-abled": {
    label: "Facilities for Differently-Abled",
    path: "/campus-life/facilities-for-differently-abled",
    groups: [
      {
        label: "Facilities for Differently-Abled",
        slots: [
          { id: "facilities-for-differently-abled", label: "Facilities for Differently-Abled", kind: "line", default: "Facilities for Differently-Abled" },
          { id: "a-barrier-free-campus", label: "A barrier-free campus", kind: "line", default: "A barrier-free environment for every student" },
        ],
      },
      {
        label: "About",
        slots: [
          { id: "about", label: "About", kind: "line", default: "About" },
          {
            id: "about-body",
            label: "About body",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering provides a barrier-free campus environment for differently-abled students and staff, including accessible pathways, ramps and washrooms, and academic support so that a disability is never an obstacle to a student's education here.",
          },
        ],
      },
    ],
  },
}
