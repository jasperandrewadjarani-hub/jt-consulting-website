// Central content file for the JT Consulting & Analytics site.
// Everything marked [PLACEHOLDER] is intentional filler pending real
// copy/assets from the client (see project notes.md).

export const site = {
  name: "JT Consulting & Analytics, Inc.",
  shortName: "JT Consulting & Analytics",
  description:
    "Data analytics, financial consulting, and custom automation for businesses that want clear answers from complex data.",
  // [PLACEHOLDER] swap for the real domain once purchased/confirmed
  url: "https://jtconsulting.example.com",
  email: "hello@jtconsulting.example", // [PLACEHOLDER]
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
];

export const pillars = [
  {
    eyebrow: "01",
    title: "Data Analytics & Dashboards",
    promise: "See what's actually happening in the business, at a glance.",
    method: "Excel, Power BI, SQL",
    href: "/services#data-analytics",
  },
  {
    eyebrow: "02",
    title: "Business & Financial Consulting",
    promise: "Financial models and forecasts you can operate yourself.",
    method: "Modeling, forecasting, strategy",
    href: "/services#financial-consulting",
  },
  {
    eyebrow: "03",
    title: "Custom Software & Automation",
    promise: "Small, sharp tools that remove the manual work.",
    method: "Scripts, integrations, automation",
    href: "/services#automation",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Listen",
    description:
      "We start with the actual problem, not a template engagement.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We map the shortest path from where you are to a working answer.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We build the model, dashboard, or tool — and explain it as we go.",
  },
  {
    number: "04",
    title: "Hand off",
    description: "You keep what we built, and you know how to run it.",
  },
] as const;

export const services = [
  {
    id: "data-analytics",
    eyebrow: "01 — Data Analytics & Dashboards",
    title: "Turn scattered data into a dashboard you trust.",
    description:
      "We clean up messy data, build the KPI dashboards your team actually checks, and automate the reporting you're currently doing by hand.",
    tooling: "Excel, Power BI, SQL",
    deliverables: [
      "KPI dashboards",
      "Reporting automation",
      "Data cleanup & modeling",
      "Ad-hoc analysis",
    ],
  },
  {
    id: "financial-consulting",
    eyebrow: "02 — Business & Financial Consulting",
    title: "Financial models built to be used, not just delivered.",
    description:
      "We build forecasting and budgeting models designed around how your team actually makes decisions, plus the strategy support to act on them.",
    tooling: "Financial modeling, forecasting, strategy",
    deliverables: [
      "Driver-based financial models",
      "Forecasting & budgeting",
      "Scenario analysis",
      "Strategy support",
    ],
  },
  {
    id: "automation",
    eyebrow: "03 — Custom Software & Automation",
    title: "The smallest tool that solves the actual problem.",
    description:
      "When a spreadsheet or a manual process is holding the team back, we build a small, sharp piece of software or automation to remove it.",
    tooling: "Scripts, integrations, workflow automation",
    deliverables: [
      "Workflow automation",
      "Systems integrations",
      "Internal tools",
      "Process scripting",
    ],
  },
] as const;

export const engagements = [
  {
    title: "Executive KPI dashboard",
    context: "A growing operations team tracking metrics across spreadsheets",
    build:
      "A single live dashboard pulling from existing data sources, refreshed automatically",
    change:
      "Leadership sees the numbers that matter every morning instead of chasing them weekly",
  },
  {
    title: "Three-year driver-based financial model",
    context: "A business planning its next stage of growth without a model to test it against",
    build:
      "A driver-based forecast model the team can update themselves as assumptions change",
    change:
      "Planning conversations start from a shared model instead of a gut feeling",
  },
  {
    title: "Automated weekly reporting pipeline",
    context: "A team spending hours each week assembling the same report by hand",
    build:
      "An automated pipeline that assembles and formats the report on a schedule",
    change: "That time goes back to the team, every single week",
  },
] as const;

export const founders = [
  {
    name: "Jasper Andrew Adjarani",
    title: "Managing Director / Co-Founder",
    bio: "[Bio copy to be supplied — 60–90 words]",
  },
  {
    name: "Christine May Valdez",
    title: "Managing Director / Co-Founder",
    bio: "[Bio copy to be supplied — 60–90 words]",
  },
] as const;

export const values = [
  "Plain answers",
  "Small and senior",
  "You own what we build",
] as const;
