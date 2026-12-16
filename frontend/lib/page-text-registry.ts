/**
 * Every piece of page wording an admin is allowed to edit.
 *
 * ## Why a registry rather than the text living in the page
 *
 * The admin screen has to be able to list a page's editable slots *before*
 * anyone has edited them, and it has to show what each one currently says. If
 * the wording lived only in the JSX, the CMS would have no way to enumerate it.
 * So this file is the single source of truth: `<CmsText>` renders the default
 * from here, and the admin screen builds its form from the same entries. They
 * cannot drift apart.
 *
 * ## How the text still gets indexed
 *
 * These defaults are compiled into the static export, so the HTML that ships -
 * and that Google reads - already contains the real wording. A CMS override is
 * applied client-side on top, exactly like every other live-data block on this
 * site. An empty database, or an unreachable API, leaves every page reading
 * precisely as it does today.
 *
 * ## Adding a page
 *
 * 1. Add an entry below keyed by the page's PAGE_SECTIONS slug.
 * 2. Move the page's wording out of the JSX into `slots`, keeping it verbatim.
 * 3. Replace the JSX with `<CmsText section="..." slot="..." />`.
 *
 * Slot ids are stable identifiers stored in the database - renaming one orphans
 * whatever the admin had written for it, so treat them as permanent.
 */

import { GENERATED_PAGE_TEXT } from "./page-text-registry.generated"
import { NAAC_FEEDBACK_FORMS, NAAC_TABS } from "./naac-tabs"

/** IQAC slots whose sections now live on the NAAC page. */
const IQAC_MOVED_TO_NAAC =
  // ...and the 70 composition.N.name/designation slots. The composition table
  // never read them - it was a list in the page's code, and now comes from
  // Admin -> Committees -> IQAC - so editing them changed nothing, which read
  // as "the IQAC composition is not editable".
  /^(minutes-of-meeting|aqar-reports|annual-reports-heading|student-satisfaction-survey|feedback-forms|feedbackForms\.\d+\.label|tabs\.(2|3|4|7)\.label|composition\.\d+\.(name|designation))$/

/** NAAC slots for blocks the tabbed layout replaced. */
const NAAC_RETIRED = /^(key-documents|explore-naac-documentation)$/

export type SlotKind = "line" | "paragraph"

export interface TextSlot {
  id: string
  /** What the admin sees in the editor, e.g. "Intro paragraph". */
  label: string
  /** `line` gets a single-line input, `paragraph` a textarea. */
  kind: SlotKind
  /** The page's own wording. Shipped in the static export; overridable. */
  default: string
  /** Optional hint shown under the field. */
  help?: string
}

export interface PageTextGroup {
  /** Heading the slots are grouped under in the editor. */
  label: string
  slots: TextSlot[]
}

export interface PageTextPage {
  /** Page name shown in the editor; matches the Page Content dropdown. */
  label: string
  /** Public path, so the editor can offer a "view page" link. */
  path: string
  groups: PageTextGroup[]
}

/**
 * Keyed by page section slug.
 *
 * The generated entries come from the one-time migration that lifted each
 * page's wording out of its JSX; the hand-written ones below are spread on top,
 * so a page curated by hand always wins over its generated equivalent.
 */
export const PAGE_TEXT: Record<string, PageTextPage> = {
  ...GENERATED_PAGE_TEXT,


  // NBA is a new page with no generated entry, the same as KGCET. It shipped
  // without one: every <CmsText section="nba"> resolved to an empty default,
  // so the page rendered with no title, no subtitle, no intro and no section
  // headings, and nothing anywhere raised an error about it.
  nba: {
    label: "NBA",
    path: "/nba",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "nba", label: "Page heading", kind: "line", default: "NBA" },
          {
            id: "national-board-of-accreditation",
            label: "Sub-heading",
            kind: "line",
            default: "National Board of Accreditation",
          },
          {
            id: "k-s-r-m-college",
            label: "Intro paragraph",
            kind: "paragraph",
            default:
              "B.Tech programmes in Civil, Electrical and Electronics, Electronics and Communication, Computer Science and Mechanical Engineering at K.S.R.M. College of Engineering are accredited by the National Board of Accreditation. NBA accreditation assesses each programme on its outcomes, curriculum, faculty and infrastructure, and is a mark of the quality of technical education it provides.",
          },
        ],
      },
      {
        label: "Sections",
        slots: [
          { id: "certificates", label: "Certificate heading", kind: "line", default: "Certificate" },
          { id: "accredited-programmes", label: "Programmes heading", kind: "line", default: "Accredited Programmes" },
          { id: "documents", label: "DCS Reports heading", kind: "line", default: "DCS Reports" },
        ],
      },
    ],
  },

  // KGCET has no generated entry - it is a new page, so its slots are all
  // hand-written here rather than spread over a generated base.
  "iqac.nirf": {
    label: "NIRF",
    path: "/nirf",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "heading", label: "Page heading", kind: "line", default: "NIRF" },
          { id: "subheading", label: "Sub-heading", kind: "line", default: "National Institutional Ranking Framework" },
          {
            id: "intro",
            label: "Intro paragraph",
            kind: "paragraph",
            default:
              "The National Institutional Ranking Framework (NIRF) of the Ministry of Education, Government of India, ranks higher education institutions on five parameters: teaching, learning and resources; research and professional practice; graduation outcomes; outreach and inclusivity; and perception. The data and reports submitted by K.S.R.M. College of Engineering are published here.",
          },
        ],
      },
    ],
  },

  kgcet: {
    label: "KGCET",
    path: "/kgcet",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "heading", label: "Page heading", kind: "line", default: "KGCET" },
          { id: "subheading", label: "Sub-heading", kind: "line", default: "Kandula Group Common Entrance Test" },
          {
            id: "intro",
            label: "Intro paragraph",
            kind: "paragraph",
            default:
              "KGCET is the scholarship entrance test of the Kandula Group of Institutions. Held every year since 2021, it exists to promote equity in education by opening opportunities to poor and deserving students, awarding scholarships against B.Tech admission on the strength of the rank secured.",
          },
        ],
      },
      {
        label: "Highlights",
        slots: [
          { id: "highlights.0.title", label: "Highlight 1 - title", kind: "line", default: "Scholarships of ₹6,000 to ₹40,000" },
          { id: "highlights.0.desc", label: "Highlight 1 - text", kind: "line", default: "Awarded against B.Tech admission, on the rank secured in the test." },
          { id: "highlights.1.title", label: "Highlight 2 - title", kind: "line", default: "Running since 2021" },
          { id: "highlights.1.desc", label: "Highlight 2 - text", kind: "line", default: "Conducted every year by the Kandula Group of Institutions." },
          { id: "highlights.2.title", label: "Highlight 3 - title", kind: "line", default: "Merit, not means alone" },
          { id: "highlights.2.desc", label: "Highlight 3 - text", kind: "line", default: "Set up to widen access for deserving students who would struggle with fees." },
        ],
      },
      {
        label: "Participation & applying",
        slots: [
          { id: "participation-heading", label: "Table heading", kind: "line", default: "Participation year by year" },
          { id: "gallery-heading", label: "Gallery heading", kind: "line", default: "From past KGCET events" },
          { id: "apply-heading", label: "Apply heading", kind: "line", default: "How to apply" },
          {
            id: "apply-body",
            label: "Apply paragraph",
            kind: "paragraph",
            default:
              "Registration is free and open to students appearing for, or having completed, Intermediate / 10+2. Complete the registration form to receive your hall ticket and the test schedule.",
          },
          {
            id: "register.href",
            label: "Registration form link",
            kind: "line",
            default: "https://docs.google.com/forms/d/e/1FAIpQLScLovBp7VOypmAjCd0fgsSZea68NPo83cXQFRt2fg3RKVy6wQ/viewform",
            help: "Leave blank to hide the Register button entirely rather than show one that goes nowhere.",
          },
          { id: "enquiry.phone", label: "Enquiry phone", kind: "line", default: "" },
        ],
      },
    ],
  },

  // "Register as Alumni" pointed at alumniregistration.php on the old site,
  // which that domain no longer serves - the button handed the visitor the
  // homepage. The URL is the college's to set now, and the button stays
  // hidden until they set one.
  // Computer Applications and Polytechnic joined the Departments page in
  // 2026-10, when the cards took the college's order. The cards keep the slot
  // numbers they were created with, so these two are 7 and 8.
  departments: {
    ...GENERATED_PAGE_TEXT.departments,
    groups: [
      ...GENERATED_PAGE_TEXT.departments.groups,
      {
        label: "Computer Applications and Polytechnic cards",
        slots: [
          { id: "DEPARTMENTS.7.name", label: "Computer Applications - name", kind: "line", default: "Computer Applications" },
          {
            id: "DEPARTMENTS.7.blurb",
            label: "Computer Applications - description",
            kind: "line",
            default: "Bachelor of Computer Applications (BCA) - programming, databases and software development.",
          },
          { id: "DEPARTMENTS.8.name", label: "Polytechnic - name", kind: "line", default: "Polytechnic" },
          {
            id: "DEPARTMENTS.8.blurb",
            label: "Polytechnic - description",
            kind: "line",
            default: "Three-year Diploma programmes in engineering.",
          },
        ],
      },
    ],
  },

  alumni: {
    ...GENERATED_PAGE_TEXT.alumni,
    groups: [
      ...GENERATED_PAGE_TEXT.alumni.groups,
      {
        label: "Alumni registration",
        slots: [
          {
            id: "register.href",
            label: "Registration form link",
            kind: "line",
            default: "",
          },
        ],
      },
    ],
  },

  // The five feedback forms were working PHP pages on the old site. That
  // domain now serves this site, so every one of them returned the homepage
  // instead of a form. The labels stay; the URL is now something the college
  // sets - a Google Form, or a new page - and a form with no URL simply does
  // not render, rather than presenting a button that goes nowhere.
  //
  // Minutes, AQARs, the survey, feedback forms and annual reports moved to the
  // NAAC page (2026-10, the college's IQAC outline), so their wording is edited
  // there now. Their old slots are hidden here rather than left listed against
  // a page that no longer shows them. Nothing had been saved under any of them.
  iqac: {
    ...GENERATED_PAGE_TEXT.iqac,
    groups: GENERATED_PAGE_TEXT.iqac.groups
      .map((g) => ({ ...g, slots: g.slots.filter((s) => !IQAC_MOVED_TO_NAAC.test(s.id)) }))
      .filter((g) => g.slots.length > 0),
  },

  // The college's outline: thirteen sections, each a tab. Section headings and
  // tab labels are the same text, edited once as tabs.<id>.
  naac: {
    ...GENERATED_PAGE_TEXT.naac,
    groups: [
      ...GENERATED_PAGE_TEXT.naac.groups
        .map((g) => ({ ...g, slots: g.slots.filter((s) => !NAAC_RETIRED.test(s.id)) }))
        .filter((g) => g.slots.length > 0),
      {
        label: "Sections (tab and heading)",
        slots: NAAC_TABS.map((t) => ({ id: `tabs.${t.id}`, label: t.label, kind: "line" as const, default: t.label })),
      },
      {
        label: "Stakeholders feedback forms",
        slots: NAAC_FEEDBACK_FORMS.flatMap((label, i) => [
          { id: `feedbackForms.${i}.label`, label: `${label} - button text`, kind: "line" as const, default: label },
          { id: `feedbackForms.${i}.href`, label: `${label} - form link`, kind: "line" as const, default: "" },
        ]),
      },
    ],
  },

  // Same spread-don't-replace rule as `about` below: the generated entry
  // carries every slot lifted out of that page's JSX.
  grievance: {
    ...GENERATED_PAGE_TEXT.grievance,
    groups: [
      ...GENERATED_PAGE_TEXT.grievance.groups,
      {
        label: "Grievance Redressal Committee",
        slots: [
          {
            id: "grievance-redressal-committee",
            label: "Committee section heading",
            kind: "line",
            default: "Grievance Redressal Committee",
          },
        ],
      },
    ],
  },

  // Extends the generated About entry rather than replacing it: a plain
  // `about: {...}` here would win outright and silently drop every slot the
  // migration lifted out of that page's JSX.
  about: {
    ...GENERATED_PAGE_TEXT.about,
    groups: [
      // The vision statement ("to-evolve-as-center-of") is no longer page
      // text: the About page shows the homepage's Vision & Mission record, so
      // the two pages always match (edit it in Homepage -> Vision / Mission).
      ...GENERATED_PAGE_TEXT.about.groups
        .filter((group) => group.label !== "Board of Studies")
        .map((group) => ({ ...group, slots: group.slots.filter((slot) => slot.id !== "to-evolve-as-center-of") })),
      {
        label: "Ombudsperson",
        slots: [
          {
            id: "ombudsman.heading",
            label: "Section heading",
            kind: "line",
            default: "Ombudsperson",
          },
          {
            id: "ombudsman.intro",
            label: "Intro paragraph",
            kind: "paragraph",
            default: "In accordance with the UGC (Redressal of Grievances of Students) Regulations, a student whose grievance is not resolved by the college's Grievance Redressal Committee may appeal to the Ombudsperson appointed by the affiliating university. Appeals should be made in writing to the address below.",
          },
          {
            id: "ombudsman.name",
            label: "Ombudsperson - name",
            kind: "line",
            default: "To be notified",
          },
          {
            id: "ombudsman.designation",
            label: "Ombudsperson - designation",
            kind: "line",
            default: "Ombudsperson, JNTUA",
          },
          {
            id: "ombudsman.email",
            label: "Ombudsperson - email",
            kind: "line",
            default: "To be notified",
          },
          {
            id: "ombudsman.phone",
            label: "Ombudsperson - phone",
            kind: "line",
            default: "To be notified",
          },
        ],
      },
      {
        label: "Sri Kandula Obul Reddy Charities",
        slots: [
          {
            id: "charities.heading",
            label: "Section heading",
            kind: "line",
            default: "Sri Kandula Obul Reddy Charities",
          },
          {
            id: "charities.p1",
            label: "Founding paragraph",
            kind: "paragraph",
            default:
              "Late Sri Kandula Obul Reddy, former Member of Parliament, transformed his noble vision into reality by establishing K.S.R.M. College of Engineering (KSRMCE) under the aegis of Sri Kandula Obul Reddy Charities in 1980. The institution was established in the rural part of Kadapa in memory of his younger son, Late Sri Kandula Srinivasa Reddy, who tragically lost his life in a road accident in New Delhi while pursuing his engineering education.",
          },
          {
            id: "charities.p2",
            label: "Vision paragraph",
            kind: "paragraph",
            default:
              "Since its inception, the institute has stood as a testament to the foresight, commitment, and social responsibility of its Founder Chairman, Late Sri Kandula Obul Reddy. He envisioned KSRMCE as a centre of excellence that would empower the youth of the rural and underserved communities of the Rayalaseema region through quality technical education. The region, characterized by its arid and semi-arid climate and recurrent drought conditions, had limited access to higher technical education. KSRMCE was established to bridge this gap and has since played a pivotal role in producing competent engineers, technologists, and leaders who have contributed significantly to society and the nation.",
          },
          {
            id: "charities.trusteesHeading",
            label: "Trustees heading",
            kind: "line",
            default: "The following are the current Managing Trustees of Sri Kandula Obul Reddy Charities",
          },
          { id: "trustees.0.name", label: "Trustee 1 - name", kind: "line", default: "Sri. K. Madan Mohan Reddy" },
          { id: "trustees.0.role", label: "Trustee 1 - role", kind: "line", default: "President" },
          { id: "trustees.1.name", label: "Trustee 2 - name", kind: "line", default: "Smt. K. Rajeswari" },
          { id: "trustees.1.role", label: "Trustee 2 - role", kind: "line", default: "Vice-President & Treasurer" },
          { id: "trustees.2.name", label: "Trustee 3 - name", kind: "line", default: "Sri. K. Chandra Obul Reddy" },
          { id: "trustees.2.role", label: "Trustee 3 - role", kind: "line", default: "Secretary" },
          { id: "trustees.3.name", label: "Trustee 4 - name", kind: "line", default: "Sri. K. Raja Mohan Reddy" },
          { id: "trustees.3.role", label: "Trustee 4 - role", kind: "line", default: "Member" },
          { id: "trustees.4.name", label: "Trustee 5 - name", kind: "line", default: "Sri. S. Venkata Siva Reddy" },
          { id: "trustees.4.role", label: "Trustee 5 - role", kind: "line", default: "Member" },
          { id: "trustees.5.name", label: "Trustee 6 - name", kind: "line", default: "Sri. K. Murali Mohan Reddy" },
          { id: "trustees.5.role", label: "Trustee 6 - role", kind: "line", default: "Member" },
        ],
      },
    ],
  },

  "professional-chapters": {
    label: "Campus Life -> Professional Chapters",
    path: "/campus-life/professional-chapters",
    groups: [
      {
        label: "Header",
        slots: [
          {
            id: "hero.title",
            label: "Page title",
            kind: "line",
            default: "Professional Chapters",
          },
          {
            id: "hero.subtitle",
            label: "Subtitle",
            kind: "line",
            default: "Department-led student associations at K.S.R.M. College of Engineering",
          },
          {
            id: "intro",
            label: "Intro paragraph",
            kind: "paragraph",
            default: "Every engineering department runs its own professional chapter, giving students a place to build on what they learn in class - through technical events, industry sessions, site visits and competitions organised by students themselves.",
          },
        ],
      },
      {
        label: "Chapters",
        slots: [
          {
            id: "chapters.0.name",
            label: "Chapter 1 - name",
            kind: "line",
            default: "Technical Club",
          },
          {
            id: "chapters.0.blurb",
            label: "Chapter 1 - description",
            kind: "paragraph",
            default: "Coding contests, hackathons, technical talks and peer workshops for Computer Science students.",
          },
          {
            id: "chapters.1.name",
            label: "Chapter 2 - name",
            kind: "line",
            default: "Echo Club",
          },
          {
            id: "chapters.1.blurb",
            label: "Chapter 2 - description",
            kind: "paragraph",
            default: "Electronics and communication projects, circuit design events and industry sessions.",
          },
          {
            id: "chapters.2.name",
            label: "Chapter 3 - name",
            kind: "line",
            default: "EEE Club",
          },
          {
            id: "chapters.2.blurb",
            label: "Chapter 3 - description",
            kind: "paragraph",
            default: "Electrical engineering seminars, energy projects and student-led technical activities.",
          },
          {
            id: "chapters.3.name",
            label: "Chapter 4 - name",
            kind: "line",
            default: "Civil Engineers Association",
          },
          {
            id: "chapters.3.blurb",
            label: "Chapter 4 - description",
            kind: "paragraph",
            default: "Site visits, surveying and structural design events for Civil Engineering students.",
          },
          {
            id: "chapters.4.name",
            label: "Chapter 5 - name",
            kind: "line",
            default: "Mechanical Engineer Association",
          },
          {
            id: "chapters.4.blurb",
            label: "Chapter 5 - description",
            kind: "paragraph",
            default: "Workshops, design competitions and industry interaction for Mechanical Engineering students.",
          },
        ],
      },
    ],
  },

  // The fest's own page. Its dates, convener and prize pool come from
  // Admin -> Events; only the page's framing wording is here.
  "college-fest": {
    label: "Campus Life → College Fest",
    path: "/campus-life/college-fest",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "hero.title", label: "Page title", kind: "line", default: "College Fest" },
          {
            id: "hero.subtitle",
            label: "Page subtitle",
            kind: "line",
            default: "KONNECT and the KSNR Trophy — a national-level techno-cultural fest and sports championship, held every year at K.S.R.M.",
          },
        ],
      },
      {
        label: "Introduction",
        slots: [
          {
            id: "intro",
            label: "Opening paragraph",
            kind: "paragraph",
            default:
              "Every year K.S.R.M. College of Engineering opens its campus to students from across the region for a fest that runs technical competitions, cultural performances and sporting championships side by side. Entries are invited from engineering colleges everywhere, and the events, dates and prizes for the current year are below.",
          },
        ],
      },
    ],
  },

  // Health facilities. Every emergency value below ships EMPTY on purpose: a
  // placeholder phone number on a health page is worse than a blank one,
  // because somebody would dial it. CmsText renders nothing for an empty
  // value, so the card simply has no number until an admin puts the real one
  // in.
  "health-facilities": {
    label: "Campus Life \u2192 Health Facilities",
    path: "/campus-life/health-facilities",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "hero.title", label: "Page title", kind: "line", default: "Health Facilities" },
          { id: "hero.subtitle", label: "Page subtitle", kind: "line", default: "Medical care, first aid and emergency support on campus" },
        ],
      },
      {
        label: "Introduction",
        slots: [
          {
            id: "intro",
            label: "Opening paragraph",
            kind: "paragraph",
            default: "K.S.R.M. College of Engineering keeps a health centre on campus for its students and staff, with first aid across the academic blocks and hostels, an ambulance for emergencies, and arrangements with hospitals in Kadapa for anything that needs more than the centre can provide.",
          },
        ],
      },
      {
        label: "Facilities",
        slots: [
          { id: "facilities.0.title", label: "1. Title - Campus Health Centre", kind: "line", default: "Campus Health Centre" },
          { id: "facilities.0.desc", label: "1. Description", kind: "paragraph", default: "A health centre on campus for students and staff, staffed during college hours for consultation and basic treatment." },
          { id: "facilities.1.title", label: "2. Title - First Aid", kind: "line", default: "First Aid" },
          { id: "facilities.1.desc", label: "2. Description", kind: "paragraph", default: "First-aid points in the academic blocks, hostels and the sports ground, checked and restocked regularly." },
          { id: "facilities.2.title", label: "3. Title - Ambulance", kind: "line", default: "Ambulance" },
          { id: "facilities.2.desc", label: "3. Description", kind: "paragraph", default: "An ambulance is available for emergencies and for transfer to hospital in Kadapa." },
          { id: "facilities.3.title", label: "4. Title - Hospital Tie-ups", kind: "line", default: "Hospital Tie-ups" },
          { id: "facilities.3.desc", label: "4. Description", kind: "paragraph", default: "Arrangements with hospitals in Kadapa so a student needing more than the campus centre can provide is seen quickly." },
          { id: "facilities.4.title", label: "5. Title - Student Counselling", kind: "line", default: "Student Counselling" },
          { id: "facilities.4.desc", label: "5. Description", kind: "paragraph", default: "Confidential counselling for students, alongside the mentoring every student has through their department." },
          { id: "facilities.5.title", label: "6. Title - Sanitation & Drinking Water", kind: "line", default: "Sanitation & Drinking Water" },
          { id: "facilities.5.desc", label: "6. Description", kind: "paragraph", default: "RO drinking water across the campus and hostels, with cleaning and water testing on a regular schedule." },
        ],
      },
      {
        label: "Emergency contacts",
        slots: [
          { id: "emergency.heading", label: "Heading", kind: "line", default: "In an emergency" },
          { id: "emergency.centre", label: "Health centre number", kind: "line", default: "", help: "Leave blank until confirmed - an unchecked number is worse than none." },
          { id: "emergency.ambulance", label: "Ambulance number", kind: "line", default: "", help: "Leave blank until confirmed." },
          { id: "emergency.hours", label: "Opening hours", kind: "line", default: "" },
        ],
      },
    ],
  },

  library: {
    label: "Library",
    path: "/campus-life/library",
    groups: [
      {
        label: "Header",
        slots: [
          { id: "hero.title", label: "Page title", kind: "line", default: "Central Library" },
          {
            id: "hero.subtitle",
            label: "Subtitle",
            kind: "line",
            default: "The depository of knowledge for our students, staff and faculty",
          },
        ],
      },
      {
        label: "About",
        slots: [
          {
            id: "about.p1",
            label: "First paragraph",
            kind: "paragraph",
            default:
              "The Library is one of the most important facilities on campus and is well developed with digital library and reprographic facilities. A three-storeyed building, the Central Library is the depository of knowledge serving the students, staff and faculty of the college. It is spacious enough to accommodate nearly 300 users at a time.",
          },
          {
            id: "about.p2",
            label: "Second paragraph",
            kind: "paragraph",
            default:
              "At present the Library holds about 65,384 volumes, and is constantly being strengthened by adding new literature in the form of encyclopedias, periodicals, text books, reference books, journals of national and international repute, and CD-ROMs. Basic literature is also acquired for new programmes. Keeping in view the growing importance of this treasure of knowledge, it has been completely automated. The college also runs a book bank for the benefit of students belonging to weaker sections and Scheduled Castes and Scheduled Tribes.",
          },
        ],
      },
      {
        label: "Vision, Mission & Goals",
        slots: [
          {
            id: "vision.text",
            label: "Vision",
            kind: "paragraph",
            default:
              "To see this Central Library on par with reputed libraries as a seminary and repository of library resources and services.",
          },
          {
            id: "mission.text",
            label: "Mission",
            kind: "paragraph",
            default:
              "To support K.S.R.M. College of Engineering to become a global leader in the fields of engineering and management technology, to create a knowledge hub, and to enable access to information and effective, innovative services to the user community.",
          },
        ],
      },
      {
        label: "Section headings",
        slots: [
          { id: "tour.heading", label: "Tour heading", kind: "line", default: "Library Tour" },
          { id: "tour.lead", label: "Tour subheading", kind: "line", default: "A look inside the Central Library." },
          { id: "services.heading", label: "Services heading", kind: "line", default: "Library Services" },
          {
            id: "services.lead",
            label: "Services subheading",
            kind: "line",
            default: "Services available to every member of the college.",
          },
          { id: "staff.heading", label: "Staff heading", kind: "line", default: "Library Staff" },
          {
            id: "staff.lead",
            label: "Staff subheading",
            kind: "line",
            default: "The Librarian and the Central Library team.",
          },
        ],
      },
      {
        label: "Contact",
        slots: [
          { id: "contact.phone", label: "Phone", kind: "line", default: "94413 73732" },
          { id: "contact.email", label: "Email", kind: "line", default: "library@ksrmce.ac.in" },
          {
            id: "contact.timings",
            label: "Timings",
            kind: "line",
            default: "09:00 am to 05:00 pm on all working days",
          },
        ],
      },
      {
        label: "Rules & Regulations",
        slots: [
          { id: "rules.0", label: "Borrowing rule 1", kind: "line", default: "Transaction hours: 09:00 am to 05:00 pm on all working days." },
          { id: "rules.1", label: "Borrowing rule 2", kind: "line", default: "Each student is allowed to loan three (03) books at any time for a loan period of 15 days." },
          { id: "rules.2", label: "Borrowing rule 3", kind: "line", default: "A student can extend a loan for two consecutive times, each of 15 days duration." },
          { id: "rules.3", label: "Borrowing rule 4", kind: "line", default: "A loan can be extended if the renewal request is made within the due date. A loan cannot be extended after the due date." },
          { id: "rules.4", label: "Borrowing rule 5", kind: "line", default: "A loan is extended if there is no hold on that title." },
          { id: "rules.5", label: "Borrowing rule 6", kind: "line", default: "Late returns will be levied a late return fine of one rupee per day per book. After 30 days, two rupees per day per book will be collected." },
          { id: "rules.6", label: "Borrowing rule 7", kind: "line", default: "A student can request a hold on a book. The book will be reserved for the student for three days after its immediate availability. After the reserve period the book goes to the general pool and the hold becomes void." },
        ],
      },
      {
        label: "Guidelines for readers",
        slots: [
          { id: "guidelines.0", label: "Guideline 1", kind: "line", default: "Identity card is a must for entering the Library and using the Library facilities." },
          { id: "guidelines.1", label: "Guideline 2", kind: "line", default: "All readers must sign the gate register kept at the entry point of the Library." },
          { id: "guidelines.2", label: "Guideline 3", kind: "line", default: "Maintain silence in the Library." },
          { id: "guidelines.3", label: "Guideline 4", kind: "line", default: "Do not displace books in racks. Each book has a designated location." },
          { id: "guidelines.4", label: "Guideline 5", kind: "line", default: "Members shall not engage in conversation in any part of the Library, so as to avoid disturbance to other readers." },
          { id: "guidelines.5", label: "Guideline 6", kind: "line", default: "Members shall not write upon, damage or mark any book belonging to the Central Library." },
          { id: "guidelines.6", label: "Guideline 7", kind: "line", default: "Members are responsible for any damage caused by them to books or any other property belonging to the Central Library." },
          { id: "guidelines.7", label: "Guideline 8", kind: "line", default: "Members leaving the Library shall stop at the exit point so that materials borrowed or taken out of the Library can be checked." },
          { id: "guidelines.8", label: "Guideline 9", kind: "line", default: "Members caught tearing pages or stealing books will be suspended forthwith from Central Library facilities, and further disciplinary action will be initiated by the college authority." },
        ],
      },
      {
        // The Librarian's own profile block, above the editable staff grid.
        // Name, qualification, specialisation, experience and photo come from
        // the Faculty record itself (Admin -> Departments -> Central Library
        // -> Faculty, the isHod row) rather than a slot here - Faculty already
        // has columns for all of those, and a second, separate copy of the
        // same facts is exactly the kind of drift that caused this page to
        // need fixing in the first place. Only what Faculty has no column for
        // stays here.
        label: "Librarian profile",
        slots: [
          {
            id: "librarian.joiningDate",
            label: "Date of joining K.S.R.M.C.E.",
            kind: "line",
            default: "09 October 2010",
          },
          {
            id: "librarian.previousExperience",
            label: "Previous experience",
            kind: "paragraph",
            default:
              "Teacher, Mangalakara Children's Home Education Centre, Puttaparthi (2004–2009); Loyola Master of Computer Science & Applications, Pulivendula (2009–2010)",
          },
          {
            id: "librarian.publications",
            label: "Publications",
            kind: "line",
            default: "12 articles in national and international conferences; 5 workshops; 6 seminars",
          },
        ],
      },

      {
        label: "stats (4 items)",
        slots: [
          {
            id: "stats.0.label",
            label: "1. label - Volumes",
            kind: "line",
            default: "Volumes",
          },
          {
            id: "stats.1.label",
            label: "2. label - Titles",
            kind: "line",
            default: "Titles",
          },
          {
            id: "stats.2.label",
            label: "3. label - Journals",
            kind: "line",
            default: "Journals",
          },
          {
            id: "stats.3.label",
            label: "4. label - Seating",
            kind: "line",
            default: "Seating",
          },
        ],
      },
      {
        label: "services (5 items)",
        slots: [
          {
            id: "services.0.desc",
            label: "1. desc - 20 systems with internet access to DELNET, I...",
            kind: "line",
            default: "20 systems with internet access to DELNET, IEEE, NLIST, JNTUA Consortium, NDLI and NPTEL.",
          },
          {
            id: "services.0.title",
            label: "1. title - Digital Library",
            kind: "line",
            default: "Digital Library",
          },
          {
            id: "services.1.desc",
            label: "2. desc - Photocopy facility on payment basis at 50 pa...",
            kind: "line",
            default: "Photocopy facility on payment basis at 50 paise per copy, 09:00 am to 05:00 pm.",
          },
          {
            id: "services.1.title",
            label: "2. title - Reprographic Services",
            kind: "line",
            default: "Reprographic Services",
          },
          {
            id: "services.2.desc",
            label: "3. desc - Dedicated internet access for reference, res...",
            kind: "line",
            default: "Dedicated internet access for reference, research and e-resource browsing.",
          },
          {
            id: "services.2.title",
            label: "3. title - Internet Services",
            kind: "line",
            default: "Internet Services",
          },
          {
            id: "services.3.desc",
            label: "4. desc - Two dedicated terminals for searching the co...",
            kind: "paragraph",
            default: "Two dedicated terminals for searching the collection by Author, Title, Subject and Publisher.",
          },
          {
            id: "services.3.title",
            label: "4. title - OPAC Services",
            kind: "line",
            default: "OPAC Services",
          },
          {
            id: "services.4.desc",
            label: "5. desc - Important information from newspapers is cli...",
            kind: "line",
            default: "Important information from newspapers is clipped and archived for the user community.",
          },
          {
            id: "services.4.title",
            label: "5. title - Newspaper Clipping Services",
            kind: "line",
            default: "Newspaper Clipping Services",
          },
        ],
      },
      {
        label: "seating (4 items)",
        slots: [
          {
            id: "seating.0.section",
            label: "1. section - Reading Section",
            kind: "line",
            default: "Reading Section",
          },
          {
            id: "seating.1.section",
            label: "2. section - Reference Section",
            kind: "line",
            default: "Reference Section",
          },
          {
            id: "seating.2.section",
            label: "3. section - Journals and News Paper Section",
            kind: "line",
            default: "Journals and News Paper Section",
          },
          {
            id: "seating.3.section",
            label: "4. section - Digital Library",
            kind: "line",
            default: "Digital Library",
          },
        ],
      },
      {
        label: "reprographics (4 items)",
        slots: [
          {
            id: "reprographics.0.item",
            label: "1. item - Xerox Machine",
            kind: "line",
            default: "Xerox Machine",
          },
          {
            id: "reprographics.1.item",
            label: "2. item - Printer",
            kind: "line",
            default: "Printer",
          },
          {
            id: "reprographics.2.item",
            label: "3. item - Bar Code Printer",
            kind: "line",
            default: "Bar Code Printer",
          },
          {
            id: "reprographics.3.item",
            label: "4. item - Bar Code Scanners",
            kind: "line",
            default: "Bar Code Scanners",
          },
        ],
      },
      {
        label: "floors (2 items)",
        slots: [
          {
            id: "floors.0.floor",
            label: "1. floor - Ground Floor",
            kind: "line",
            default: "Ground Floor",
          },
          {
            id: "floors.1.floor",
            label: "2. floor - First Floor",
            kind: "line",
            default: "First Floor",
          },
        ],
      },
      {
        label: "holdings (7 items)",
        slots: [
          {
            id: "holdings.0.branch",
            label: "1. branch - Civil",
            kind: "line",
            default: "Civil",
          },
          {
            id: "holdings.1.branch",
            label: "2. branch - CSE",
            kind: "line",
            default: "CSE",
          },
          {
            id: "holdings.2.branch",
            label: "3. branch - EEE",
            kind: "line",
            default: "EEE",
          },
          {
            id: "holdings.3.branch",
            label: "4. branch - ECE",
            kind: "line",
            default: "ECE",
          },
          {
            id: "holdings.4.branch",
            label: "5. branch - Mechanical",
            kind: "line",
            default: "Mechanical",
          },
          {
            id: "holdings.5.branch",
            label: "6. branch - Humanities & Sciences",
            kind: "line",
            default: "Humanities & Sciences",
          },
          {
            id: "holdings.6.branch",
            label: "7. branch - General",
            kind: "line",
            default: "General",
          },
        ],
      },
      {
        label: "journals (6 items)",
        slots: [
          {
            id: "journals.0.branch",
            label: "1. branch - Civil",
            kind: "line",
            default: "Civil",
          },
          {
            id: "journals.1.branch",
            label: "2. branch - CSE",
            kind: "line",
            default: "CSE",
          },
          {
            id: "journals.2.branch",
            label: "3. branch - EEE",
            kind: "line",
            default: "EEE",
          },
          {
            id: "journals.3.branch",
            label: "4. branch - ECE",
            kind: "line",
            default: "ECE",
          },
          {
            id: "journals.4.branch",
            label: "5. branch - Mechanical",
            kind: "line",
            default: "Mechanical",
          },
          {
            id: "journals.5.branch",
            label: "6. branch - Humanities & Sciences",
            kind: "line",
            default: "Humanities & Sciences",
          },
        ],
      },
      {
        label: "otherHoldings (6 items)",
        slots: [
          {
            id: "otherHoldings.0.title",
            label: "1. title - NPTEL Video Lectures",
            kind: "line",
            default: "NPTEL Video Lectures",
          },
          {
            id: "otherHoldings.1.title",
            label: "2. title - DVDs, CDs & Floppies",
            kind: "line",
            default: "DVDs, CDs & Floppies",
          },
          {
            id: "otherHoldings.2.title",
            label: "3. title - Question Papers (All Branches)",
            kind: "line",
            default: "Question Papers (All Branches)",
          },
          {
            id: "otherHoldings.3.title",
            label: "4. title - Newspaper Clippings",
            kind: "line",
            default: "Newspaper Clippings",
          },
          {
            id: "otherHoldings.4.title",
            label: "5. title - Back Volumes of National & International Jou...",
            kind: "line",
            default: "Back Volumes of National & International Journals",
          },
          {
            id: "otherHoldings.5.title",
            label: "6. title - Back Volumes of Project Reports",
            kind: "line",
            default: "Back Volumes of Project Reports",
          },
        ],
      },
      {
        label: "eresources (6 items)",
        slots: [
          {
            id: "eresources.0.desc",
            label: "1. desc - Full-text access to IEEE transactions, confe...",
            kind: "paragraph",
            default: "Full-text access to IEEE transactions, conference proceedings and standards in electrical engineering and computer science.",
          },
          {
            id: "eresources.0.title",
            label: "1. title - IEEE Xplore",
            kind: "line",
            default: "IEEE Xplore",
          },
          {
            id: "eresources.1.desc",
            label: "2. desc - Developing Library Network - resource sharin...",
            kind: "paragraph",
            default: "Developing Library Network - resource sharing, inter-library loan and access to a large union catalogue of Indian libraries.",
          },
          {
            id: "eresources.1.title",
            label: "2. title - DELNET",
            kind: "line",
            default: "DELNET",
          },
          {
            id: "eresources.2.desc",
            label: "3. desc - National Library and Information Services In...",
            kind: "paragraph",
            default: "National Library and Information Services Infrastructure for Scholarly Content - e-journals and e-books across disciplines.",
          },
          {
            id: "eresources.2.title",
            label: "3. title - NLIST",
            kind: "line",
            default: "NLIST",
          },
          {
            id: "eresources.3.desc",
            label: "4. desc - National Digital Library of India - a single...",
            kind: "paragraph",
            default: "National Digital Library of India - a single-window search for learning resources from Indian institutions. The college runs an NDLI Club.",
          },
          {
            id: "eresources.3.title",
            label: "4. title - NDLI & NDLI Club",
            kind: "line",
            default: "NDLI & NDLI Club",
          },
          {
            id: "eresources.4.desc",
            label: "5. desc - Consortium access provided through Jawaharla...",
            kind: "paragraph",
            default: "Consortium access provided through Jawaharlal Nehru Technological University Anantapur for affiliated colleges.",
          },
          {
            id: "eresources.4.title",
            label: "5. title - JNTUA Consortium",
            kind: "line",
            default: "JNTUA Consortium",
          },
          {
            id: "eresources.5.desc",
            label: "6. desc - 3,500 video lectures from IIT and IISc facul...",
            kind: "line",
            default: "3,500 video lectures from IIT and IISc faculty across engineering, science and humanities.",
          },
          {
            id: "eresources.5.title",
            label: "6. title - NPTEL",
            kind: "line",
            default: "NPTEL",
          },
        ],
      },
      {
        label: "practices (8 items)",
        slots: [
          {
            id: "practices.0.body",
            label: "1. body - Books and journals are recommended by facult...",
            kind: "paragraph",
            default: "Books and journals are recommended by faculty using selection tools such as Books in Print, trade catalogues and publishers' catalogues, with the decision taken by the Library Committee and the Librarian. For general and reference books, students may recommend titles to the Librarian. Orders are then placed with approved vendors.",
          },
          {
            id: "practices.0.title",
            label: "1. title - Book Selection & Procurement",
            kind: "line",
            default: "Book Selection & Procurement",
          },
          {
            id: "practices.1.body",
            label: "2. body - The Library has adopted the Dewey Decimal Cl...",
            kind: "paragraph",
            default: "The Library has adopted the Dewey Decimal Classification (DDC 22nd edition) scheme, which is widely recognised by the AICTE.",
          },
          {
            id: "practices.1.title",
            label: "2. title - Classification Scheme",
            kind: "line",
            default: "Classification Scheme",
          },
          {
            id: "practices.2.body",
            label: "3. body - Books are arranged according to call numbers...",
            kind: "paragraph",
            default: "Books are arranged according to call numbers on the shelves. The OPAC facility assists users and faculty in locating books - the database can be searched by Author, Title, Accession Number and Publisher.",
          },
          {
            id: "practices.2.title",
            label: "3. title - Locating Documents",
            kind: "line",
            default: "Locating Documents",
          },
          {
            id: "practices.3.body",
            label: "4. body - The Library follows an open system. Books ar...",
            kind: "paragraph",
            default: "The Library follows an open system. Books are arranged as Text Books (for issue) and Reference Books (for reading only). Acquired books are accessioned and classified, and newly procured titles are displayed within 15 days.",
          },
          {
            id: "practices.3.title",
            label: "4. title - Arrangement of Books",
            kind: "line",
            default: "Arrangement of Books",
          },
          {
            id: "practices.4.body",
            label: "5. body - The Library receives 22 magazines and 11 new...",
            kind: "paragraph",
            default: "The Library receives 22 magazines and 11 newspapers, along with Employment News and Assignment Abroad Times, which provide the latest information on job opportunities to the user community.",
          },
          {
            id: "practices.4.title",
            label: "5. title - Magazines & Newspapers",
            kind: "line",
            default: "Magazines & Newspapers",
          },
          {
            id: "practices.5.body",
            label: "6. body - The Library subscribes to about 32 national ...",
            kind: "paragraph",
            default: "The Library subscribes to about 32 national periodicals and magazines, displayed branch-wise on separate racks. The latest issue is displayed on the rack with back volumes kept beneath. Bulletins and newsletters received on gratis or exchange from other organisations and libraries are arranged separately.",
          },
          {
            id: "practices.5.title",
            label: "6. title - Current Periodicals",
            kind: "line",
            default: "Current Periodicals",
          },
          {
            id: "practices.6.body",
            label: "7. body - Loose issues of periodicals are withdrawn fo...",
            kind: "paragraph",
            default: "Loose issues of periodicals are withdrawn for binding as soon as a volume is complete. These bound volumes are arranged systematically in the reference section - about 250 back volumes of journals across different branches.",
          },
          {
            id: "practices.6.title",
            label: "7. title - Back Volumes of Periodicals",
            kind: "line",
            default: "Back Volumes of Periodicals",
          },
          {
            id: "practices.7.body",
            label: "8. body - The Reference Section holds subject books, d...",
            kind: "paragraph",
            default: "The Reference Section holds subject books, dictionaries, handbooks and current technical information for in-library consultation.",
          },
          {
            id: "practices.7.title",
            label: "8. title - Reference Service",
            kind: "line",
            default: "Reference Service",
          },
        ],
      },
      {
        label: "committee (8 items)",
        slots: [
          {
            id: "committee.0.dept",
            label: "1. dept - ME",
            kind: "line",
            default: "ME",
          },
          {
            id: "committee.0.desig",
            label: "1. desig - Principal",
            kind: "line",
            default: "Principal",
          },
          {
            id: "committee.0.name",
            label: "1. name - Dr. V.S.S. Murthy",
            kind: "line",
            default: "Dr. V.S.S. Murthy",
          },
          {
            id: "committee.0.role",
            label: "1. role - Chairman",
            kind: "line",
            default: "Chairman",
          },
          {
            id: "committee.1.dept",
            label: "2. dept - Library",
            kind: "line",
            default: "Library",
          },
          {
            id: "committee.1.desig",
            label: "2. desig - Librarian",
            kind: "line",
            default: "Librarian",
          },
          {
            id: "committee.1.name",
            label: "2. name - Smt. L. Sasikala",
            kind: "line",
            default: "Smt. L. Sasikala",
          },
          {
            id: "committee.1.role",
            label: "2. role - Convener",
            kind: "line",
            default: "Convener",
          },
          {
            id: "committee.2.dept",
            label: "3. dept - CE",
            kind: "line",
            default: "CE",
          },
          {
            id: "committee.2.desig",
            label: "3. desig - Assistant Professor",
            kind: "line",
            default: "Assistant Professor",
          },
          {
            id: "committee.2.name",
            label: "3. name - Sri. P. Pavan Kumar",
            kind: "line",
            default: "Sri. P. Pavan Kumar",
          },
          {
            id: "committee.2.role",
            label: "3. role - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.3.dept",
            label: "4. dept - EEE",
            kind: "line",
            default: "EEE",
          },
          {
            id: "committee.3.desig",
            label: "4. desig - Associate Professor",
            kind: "line",
            default: "Associate Professor",
          },
          {
            id: "committee.3.name",
            label: "4. name - Dr. C. Kumar Reddy",
            kind: "line",
            default: "Dr. C. Kumar Reddy",
          },
          {
            id: "committee.3.role",
            label: "4. role - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.4.dept",
            label: "5. dept - Mechanical",
            kind: "line",
            default: "Mechanical",
          },
          {
            id: "committee.4.desig",
            label: "5. desig - Assistant Professor",
            kind: "line",
            default: "Assistant Professor",
          },
          {
            id: "committee.4.name",
            label: "5. name - Sri. D. Merwin Rajesh",
            kind: "line",
            default: "Sri. D. Merwin Rajesh",
          },
          {
            id: "committee.4.role",
            label: "5. role - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.5.dept",
            label: "6. dept - ECE",
            kind: "line",
            default: "ECE",
          },
          {
            id: "committee.5.desig",
            label: "6. desig - Assistant Professor",
            kind: "line",
            default: "Assistant Professor",
          },
          {
            id: "committee.5.name",
            label: "6. name - Miss. S. Jabeen",
            kind: "line",
            default: "Miss. S. Jabeen",
          },
          {
            id: "committee.5.role",
            label: "6. role - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.6.dept",
            label: "7. dept - CSE",
            kind: "line",
            default: "CSE",
          },
          {
            id: "committee.6.desig",
            label: "7. desig - Assistant Professor",
            kind: "line",
            default: "Assistant Professor",
          },
          {
            id: "committee.6.name",
            label: "7. name - Miss. T. Anitha",
            kind: "line",
            default: "Miss. T. Anitha",
          },
          {
            id: "committee.6.role",
            label: "7. role - Member",
            kind: "line",
            default: "Member",
          },
          {
            id: "committee.7.dept",
            label: "8. dept - H&S",
            kind: "line",
            default: "H&S",
          },
          {
            id: "committee.7.desig",
            label: "8. desig - Assistant Professor",
            kind: "line",
            default: "Assistant Professor",
          },
          {
            id: "committee.7.name",
            label: "8. name - Sri. D. Mallikarjun Reddy",
            kind: "line",
            default: "Sri. D. Mallikarjun Reddy",
          },
          {
            id: "committee.7.role",
            label: "8. role - Member",
            kind: "line",
            default: "Member",
          },
        ],
      },
    ],
  },
}

/** Flattens a page's groups into its slots, in editor order. */
export function slotsForPage(section: string): TextSlot[] {
  return (PAGE_TEXT[section]?.groups ?? []).flatMap((g) => g.slots)
}

/**
 * The database key for a slot. Namespaced by page so two pages can both have
 * an "about.p1" without colliding.
 */
export function slotKey(section: string, slotId: string): string {
  return `${section}.${slotId}`
}

/** The page's own wording for a slot, or "" if the slot is unknown. */
export function defaultText(section: string, slotId: string): string {
  return slotsForPage(section).find((s) => s.id === slotId)?.default ?? ""
}

/** Pages that have editable text, for the admin dropdown. */
export function pagesWithText(): { value: string; label: string }[] {
  return Object.entries(PAGE_TEXT).map(([value, page]) => ({ value, label: page.label }))
}
