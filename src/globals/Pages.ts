// One global per page (or group of pages) whose content is a fixed set of sections rather than a list of records.
import type { Field, GlobalConfig } from "payload";
import { globalAccess } from "../cms/access";
import { cardList, faqList, imageField, linkFields, needsReviewField, personRoleList, statList, textList } from "../cms/fields";

const group = "Pages";

/** A person from the People collection plus the role shown in this context. */
const personWithRole = (name: string, label: string): Field => ({
  name,
  label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        { name: "person", type: "relationship", relationTo: "people" },
        { name: "role", type: "text" },
      ],
    },
  ],
});

const tab = (label: string, fields: Field[]) => ({ label, fields });

/** A signed message on a page: who it is from, their role, and the text. */
const messageGroup = (name: string, label: string, extra: Field[] = []): Field => ({
  name,
  label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        { name: "person", label: "From", type: "relationship", relationTo: "people" },
        { name: "role", type: "text" },
      ],
    },
    { name: "heading", type: "text" },
    { name: "message", type: "textarea", admin: { description: "Leave a blank line between paragraphs." } },
    ...extra,
  ],
});

export const Homepage: GlobalConfig = {
  slug: "homepage",
  label: "Homepage",
  admin: { group },
  access: globalAccess,
  fields: [
    {
      name: "proofPoints",
      label: "Proof points",
      type: "array",
      labels: { singular: "Proof point", plural: "Proof points" },
      admin: { description: "Short, verifiable claims. Each should be backed by a charter, award or news story." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "big", label: "Headline", type: "text", required: true, admin: { width: "25%", description: "e.g. Chartered, 3rd" } },
            { name: "line", type: "text", required: true },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "source", type: "text", required: true },
            { name: "href", label: "Link", type: "text" },
          ],
        },
      ],
    },
    {
      name: "excellenceStories",
      label: "Stories of excellence",
      type: "relationship",
      relationTo: "news",
      hasMany: true,
      admin: { description: "News stories shown under “Stories of excellence”, in this order." },
    },
    cardList("researchPillars", "Research pillars", [imageField("image"), { name: "href", label: "Link", type: "text" }]),
  ],
};

export const AboutUniversity: GlobalConfig = {
  slug: "about-university",
  label: "About the University",
  admin: { group, description: "Mission, values, history and key facts used on the About pages and across the site." },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Mission & values", [
          { name: "mission", type: "textarea", required: true },
          { name: "vision", type: "text", required: true },
          cardList("coreValues", "Core values"),
          cardList("whyKcu", "Why KCU"),
        ]),
        tab("Facts", [
          { ...statList("stats", "Headline stats"), admin: { description: "Write {programmes} or {partners} in a value to show the live count, e.g. {partners}+" } },
          {
            name: "factSheet",
            label: "Fact sheet",
            type: "array",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "label", type: "text", required: true, admin: { width: "30%" } },
                  { name: "value", type: "text", required: true },
                ],
              },
            ],
          },
          {
            name: "latestGraduation",
            label: "Latest graduation",
            type: "group",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", admin: { description: "e.g. 6th Graduation Ceremony" } },
                  { name: "date", type: "text" },
                ],
              },
              {
                type: "row",
                fields: [
                  { name: "graduates", type: "text" },
                  { name: "doctors", label: "New doctors", type: "text" },
                ],
              },
              { name: "countries", type: "text", hasMany: true },
              { name: "story", label: "News story", type: "relationship", relationTo: "news" },
            ],
          },
          {
            name: "achievementStories",
            label: "Recent student achievements",
            type: "relationship",
            relationTo: "news",
            hasMany: true,
          },
        ]),
        tab("History", [
          {
            name: "history",
            type: "array",
            labels: { singular: "Milestone", plural: "Milestones" },
            fields: [
              {
                type: "row",
                fields: [
                  { name: "year", type: "text", required: true, admin: { width: "20%" } },
                  { name: "title", type: "text", required: true },
                ],
              },
              { name: "text", type: "textarea" },
            ],
          },
        ]),
        tab("Recognition", [
          cardList("accreditations", "Accreditations"),
          {
            name: "recognition",
            label: "Recognising bodies",
            type: "array",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "short", label: "Short name", type: "text", required: true, admin: { width: "20%" } },
                ],
              },
              { name: "text", type: "text" },
            ],
          },
        ]),
      ],
    },
  ],
};

export const Leadership: GlobalConfig = {
  slug: "leadership",
  label: "Leadership & governance",
  admin: {
    group,
    description: "Who sits on each body, in display order. Add or edit the people themselves under People.",
  },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Vice Chancellor", [
          {
            name: "viceChancellor",
            type: "group",
            fields: [
              { name: "person", type: "relationship", relationTo: "people", required: true },
              { name: "message", label: "Welcome message", type: "richText" },
            ],
          },
          cardList("strategicPriorities", "Strategic priorities"),
        ]),
        tab("Management", [personRoleList("management", "University management")]),
        tab("Trustees & council", [personRoleList("trustees", "Board of Trustees"), personRoleList("council", "University Council")]),
        tab("Guild", [personRoleList("guildLeaders", "Guild leaders"), personRoleList("guildCabinet", "Guild cabinet")]),
        tab("Quality assurance", [
          personRoleList("qaTeam", "Quality assurance team"),
          {
            name: "qualityAssurance",
            label: "Quality Assurance page",
            type: "group",
            admin: { description: "The page at /about/quality-assurance." },
            fields: [
              { name: "intro", type: "textarea" },
              messageGroup("message", "Welcome message"),
              cardList("functions", "What the directorate does"),
            ],
          },
        ]),
      ],
    },
  ],
};

export const Admissions: GlobalConfig = {
  slug: "admissions",
  label: "Admissions",
  admin: { group },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Intakes", [
          {
            name: "intakes",
            type: "array",
            labels: { singular: "Intake", plural: "Intakes" },
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "status", type: "text", required: true, admin: { width: "25%", description: "e.g. Open" } },
                ],
              },
              {
                type: "row",
                fields: [
                  { name: "opens", type: "text" },
                  { name: "closes", type: "text" },
                  { name: "starts", type: "text" },
                ],
              },
            ],
          },
        ]),
        tab("How to apply", [
          cardList("applicationSteps", "Application steps"),
          cardList("joinSteps", "Short version (3 steps)"),
          textList("requiredDocuments", "Required documents"),
        ]),
        tab("Entry requirements", [
          {
            name: "entryRequirements",
            type: "group",
            admin: { description: "General requirements by level. Programme-specific subjects are set on each programme." },
            fields: [
              textList("degree", "Undergraduate degree"),
              textList("diploma", "Diploma"),
              textList("hec", "Higher Education Certificate"),
              textList("certificate", "Professional certificate"),
            ],
          },
        ]),
        tab("Fees", [
          { name: "feesIntro", label: "Introduction", type: "textarea" },
          { name: "feesInfo", label: "How fees are set", type: "textarea" },
          textList("feeResponsibilities", "Student responsibilities"),
          textList("feeCategories", "Fee categories"),
        ]),
        tab("Funding & FAQs", [cardList("funding", "Funding options", [{ name: "href", label: "Link", type: "text" }]), faqList("faqs", "Admission FAQs")]),
      ],
    },
    needsReviewField,
  ],
};

export const IntakeCampaign: GlobalConfig = {
  slug: "intake-campaign",
  label: "Intake campaign",
  admin: { group, description: "The current admissions campaign: countdown dates, featured programmes and flyers. Update for each intake." },
  access: globalAccess,
  fields: [
    { name: "name", type: "text", required: true, admin: { description: "e.g. January 2027 Intake" } },
    {
      type: "row",
      fields: [
        { name: "closes", label: "Applications close", type: "date", admin: { date: { pickerAppearance: "dayOnly" }, description: "Leave empty until confirmed: the site then says applications are open, with no countdown." } },
        { name: "starts", label: "Classes start", type: "date", admin: { date: { pickerAppearance: "dayOnly" }, description: "Leave empty until confirmed." } },
      ],
    },
    {
      name: "featured",
      label: "Featured programmes",
      type: "array",
      fields: [
        { name: "programme", type: "relationship", relationTo: "programmes", required: true },
        { name: "tagline", type: "text", required: true },
        imageField("image", { required: true }),
        { name: "imageAlt", label: "Image alt text", type: "text" },
      ],
    },
    {
      name: "flyers",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "file", type: "upload", relationTo: "media", required: true },
      ],
    },
  ],
};

export const StudentLife: GlobalConfig = {
  slug: "student-life",
  label: "Campus life",
  admin: { group },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Clubs", [
          {
            name: "clubs",
            type: "array",
            labels: { singular: "Club", plural: "Clubs" },
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "type", type: "select", required: true, options: ["Sport", "Service", "Faith", "Professional", "Culture"] },
                ],
              },
              { name: "text", type: "text" },
            ],
          },
        ]),
        tab("Accommodation", [
          {
            name: "accommodation",
            type: "array",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "price", type: "text", required: true },
                ],
              },
              { name: "text", type: "textarea" },
            ],
          },
        ]),
        tab("Support", [cardList("supportServices", "Support services")]),
        tab("Student Guild", [
          {
            name: "guild",
            type: "group",
            admin: { description: "Shown with the Guild leaders on the Campus life page. The leaders themselves are under Leadership & governance → Guild." },
            fields: [
              { name: "intro", type: "textarea" },
              { name: "about", type: "textarea", admin: { description: "Who the Guild is and its mission. Leave a blank line between paragraphs." } },
              textList("areas", "Key areas of work"),
              messageGroup("message", "Message from the Guild President", [{ name: "signOff", label: "Sign-off", type: "text" }]),
            ],
          },
        ]),
        tab("Campus video", [
          {
            name: "campusTour",
            type: "group",
            fields: [
              { name: "title", type: "text" },
              { name: "caption", type: "text" },
              {
                type: "row",
                fields: [
                  { name: "videoWebm", label: "Video (WebM)", type: "upload", relationTo: "media" },
                  { name: "videoMp4", label: "Video (MP4)", type: "upload", relationTo: "media" },
                ],
              },
              imageField("poster"),
              { name: "duration", type: "text", admin: { description: "e.g. 1:16" } },
            ],
          },
        ]),
      ],
    },
    needsReviewField,
  ],
};

export const StudentsParents: GlobalConfig = {
  slug: "students-parents",
  label: "Students & parents",
  admin: { group, description: "Current students hub and the Parents & sponsors page." },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Current students", [
          {
            name: "studentPortals",
            label: "Portals",
            type: "array",
            fields: [...linkFields, { name: "text", type: "text" }],
          },
          cardList("studentTasks", "Common tasks", [{ name: "href", label: "Link", type: "text" }]),
          cardList("feeSteps", "How to pay fees"),
          cardList("studentSupport", "Support"),
        ]),
        tab("Parents & sponsors", [cardList("parentReasons", "Why parents choose KCU"), faqList("parentFaqs", "Parent FAQs")]),
        tab("Dean of Students", [
          {
            name: "deanOfStudents",
            type: "group",
            admin: { description: "Shown on the Current students page." },
            fields: [
              { name: "intro", type: "textarea" },
              messageGroup("message", "Message from the Dean"),
              cardList("commitments", "Commitments"),
              textList("studentActions", "What the Dean asks of students"),
              textList("officeAreas", "The office supports"),
            ],
          },
        ]),
        tab("Counselling", [
          {
            name: "counselling",
            type: "group",
            admin: { description: "The page at /students/counselling." },
            fields: [
              { name: "intro", type: "textarea" },
              messageGroup("message", "Message from the counsellor"),
              {
                type: "row",
                fields: [
                  { name: "vision", type: "textarea" },
                  { name: "mission", type: "textarea" },
                ],
              },
              textList("values", "Values"),
              textList("channels", "Ways to get help"),
              {
                name: "concernAreas",
                label: "What counselling can help with",
                type: "array",
                admin: { initCollapsed: true },
                fields: [
                  { name: "title", type: "text", required: true },
                  { name: "summary", type: "textarea" },
                  textList("items", "Examples"),
                ],
              },
              {
                type: "row",
                fields: [
                  { name: "location", type: "text" },
                  { name: "days", type: "text" },
                  { name: "time", type: "text" },
                ],
              },
              { name: "closing", label: "Closing line", type: "text" },
            ],
          },
        ]),
        tab("Graduation", [
          {
            name: "graduation",
            type: "group",
            admin: { description: "The page at /students/graduation. The latest ceremony's facts are under About the University." },
            fields: [
              { name: "intro", type: "textarea" },
              { name: "eligibility", type: "textarea" },
              { name: "clearanceText", label: "Clearance", type: "textarea" },
              textList("clearanceOffices", "Offices that clear graduands"),
              { name: "clearanceForm", label: "Clearance form (PDF)", type: "upload", relationTo: "media" },
              {
                name: "fees",
                type: "array",
                fields: [
                  {
                    type: "row",
                    fields: [
                      { name: "label", type: "text", required: true },
                      { name: "value", label: "Amount", type: "text", required: true },
                    ],
                  },
                  { name: "covers", label: "What it covers", type: "textarea" },
                ],
              },
              { name: "listTitle", label: "Graduation list title", type: "text" },
              { name: "listText", label: "Graduation list text", type: "textarea" },
              { name: "listNote", label: "Graduation list note", type: "text" },
              { name: "listFile", label: "Graduation list (PDF)", type: "upload", relationTo: "media" },
              textList("checklist", "Before graduation"),
              textList("guidelines", "On graduation day"),
            ],
          },
        ]),
      ],
    },
    needsReviewField,
  ],
};

export const Library: GlobalConfig = {
  slug: "library",
  label: "Library",
  admin: { group },
  access: globalAccess,
  fields: [
    personWithRole("librarian", "Librarian"),
    {
      name: "hours",
      label: "Opening hours",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "days", type: "text", required: true },
            { name: "time", type: "text", required: true },
          ],
        },
      ],
    },
    cardList("services", "Services"),
    { name: "welcome", label: "Welcome from the Librarian", type: "textarea", admin: { description: "Leave a blank line between paragraphs." } },
    { name: "theme", type: "text" },
    {
      type: "row",
      fields: [
        { name: "vision", type: "textarea" },
        { name: "mission", type: "textarea" },
      ],
    },
    cardList("values", "Values"),
    textList("eResourceSteps", "How to use e-resources"),
    textList("rules", "Library rules"),
    faqList("faqs", "Library FAQs"),
    needsReviewField,
  ],
};

export const ResearchPage: GlobalConfig = {
  slug: "research-page",
  label: "Research",
  admin: { group, description: "Research page sections. Centres, projects and publications have their own lists under Academics." },
  access: globalAccess,
  fields: [personWithRole("director", "Director of research"), cardList("researchAreas", "Research areas"), cardList("researchSupport", "Research support"), needsReviewField],
};

export const Postgraduate: GlobalConfig = {
  slug: "postgraduate",
  label: "Postgraduate",
  admin: { group },
  access: globalAccess,
  fields: [
    { name: "intro", type: "textarea", required: true },
    { name: "status", type: "text", admin: { description: "e.g. Proposed, subject to NCHE accreditation" } },
    personWithRole("director", "Director"),
    {
      name: "programmes",
      label: "Proposed programmes",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        {
          type: "row",
          fields: [
            { name: "school", type: "relationship", relationTo: "schools" },
            { name: "duration", type: "text" },
            { name: "mode", type: "text" },
          ],
        },
        { name: "text", type: "textarea" },
      ],
    },
    needsReviewField,
  ],
};

export const AlumniPage: GlobalConfig = {
  slug: "alumni-page",
  label: "Alumni",
  admin: { group },
  access: globalAccess,
  fields: [
    {
      type: "row",
      fields: [
        { name: "graduates", label: "Number of graduates", type: "text" },
        { name: "ceremonies", label: "Graduation ceremonies", type: "text" },
      ],
    },
    cardList("benefits", "Alumni benefits"),
    {
      name: "spotlight",
      label: "Alumni spotlight",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", required: true },
            { name: "programme", type: "text", admin: { description: "e.g. MBChB, 2023" } },
          ],
        },
        { name: "now", label: "Now", type: "text", admin: { description: "Current job" } },
        imageField("photo"),
        { name: "quote", type: "textarea" },
        { name: "sample", label: "Illustrative (fictional)", type: "checkbox", defaultValue: false },
      ],
    },
  ],
};

export const OutcomesPress: GlobalConfig = {
  slug: "outcomes-press",
  label: "Outcomes & press",
  admin: { group, description: "Graduate outcomes, the press office and brand assets." },
  access: globalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        tab("Graduate outcomes", [
          statList("outcomeStats", "Outcome stats"),
          { name: "outcomesNote", label: "Footnote", type: "textarea" },
          {
            name: "destinations",
            label: "Typical first jobs, by school",
            type: "array",
            fields: [
              { name: "school", type: "relationship", relationTo: "schools", required: true },
              { name: "roles", type: "text", hasMany: true },
            ],
          },
        ]),
        tab("Press", [
          {
            name: "pressContact",
            type: "group",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "person", type: "relationship", relationTo: "people" },
                  { name: "role", type: "text" },
                ],
              },
              { name: "email", type: "email" },
            ],
          },
          {
            name: "brandAssets",
            type: "array",
            fields: [
              { name: "label", type: "text", required: true },
              { name: "file", type: "upload", relationTo: "media", required: true },
            ],
          },
          {
            name: "brandColours",
            type: "array",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "hex", type: "text", required: true, admin: { description: "e.g. #0b6232" } },
                ],
              },
            ],
          },
        ]),
      ],
    },
    needsReviewField,
  ],
};

export const AcademicCalendar: GlobalConfig = {
  slug: "academic-calendar",
  label: "Academic calendar",
  admin: { group },
  access: globalAccess,
  fields: [
    { name: "academicYear", type: "text", required: true, admin: { description: "e.g. 2026/2027" } },
    {
      name: "terms",
      type: "array",
      labels: { singular: "Term", plural: "Terms" },
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", required: true, admin: { description: "e.g. Semester I" } },
            { name: "summary", type: "text", admin: { description: "e.g. August – December 2026" } },
          ],
        },
        {
          name: "items",
          label: "Dates",
          type: "array",
          labels: { singular: "Date", plural: "Dates" },
          admin: { initCollapsed: true },
          fields: [
            { name: "title", type: "text", required: true },
            {
              type: "row",
              fields: [
                { name: "start", type: "date", required: true, admin: { date: { pickerAppearance: "dayOnly" } } },
                { name: "end", label: "End (for ranges)", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
                {
                  name: "kind",
                  type: "select",
                  required: true,
                  options: ["Semester", "Registration", "Exams", "Holiday", "Ceremony", "Admissions"],
                },
              ],
            },
          ],
        },
      ],
    },
    needsReviewField,
  ],
};

export const pageGlobals = [
  Homepage,
  AboutUniversity,
  Leadership,
  Admissions,
  IntakeCampaign,
  StudentLife,
  StudentsParents,
  Library,
  ResearchPage,
  Postgraduate,
  AlumniPage,
  OutcomesPress,
  AcademicCalendar,
];
