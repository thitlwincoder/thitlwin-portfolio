export type HeadlineLine = { text: string; italic?: boolean };

export const copy = {
  nav: {
    brand: "Thit Lwin",
    skip: "Skip to content",
    home: "Thit Lwin — home",
    work: "Work",
    about: "About",
    toolkit: "Toolkit",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Thit Lwin — Software builder, Myanmar",
    headline: [
      { text: "Software for the" },
      { text: "way we read, learn", italic: true },
      { text: "& remember." },
    ] as HeadlineLine[],
    sub: "I'm Thit Lwin, a developer in Myanmar. I make offline-first reading apps, a JLPT learning platform written in Myanmar, and the on-device tools that hold them up.",
    ctaWork: "See selected work",
    ctaContact: "Get in touch",
    status: "Available for selected projects",
    location: "Myanmar",
    scroll: "Scroll",
  },
  marquee: {
    items: [
      "Offline-first",
      "Myanmar-first",
      "Mobile",
      "On-device ML",
      "Full-stack",
      "Editorial design",
    ],
  },
  work: {
    kicker: "01 — Selected Work",
    hint: "Two projects, built end to end.",
    viewCase: "View case study",
  },
  about: {
    kicker: "02 — About",
    heading: "I like the unglamorous problems.",
    body: [
      "The ones that start with a real annoyance — Burmese text that renders wrong, a 267-page scanned book that should fit in a pocket, a grammar explanation that only makes sense in English. I work across the stack to make those things work: Kotlin and Compose, Swift, Flutter, TypeScript and Next.js, Python and on-device ML.",
      "I ship small, measure what happened, and keep going. Most of what I make starts as something I want to use myself.",
    ],
    facts: [
      { label: "Based in", value: "Myanmar" },
      { label: "Focus", value: "Mobile · On-device ML · Full-stack" },
      { label: "Currently", value: "Building ThitKhet Reader & Momiyuri" },
      { label: "Working", value: "Solo, and with small teams" },
    ],
  },
  toolkit: {
    kicker: "03 — Toolkit",
    heading: "Tools I reach for.",
    groups: [
      {
        name: "Mobile",
        items: ["Kotlin", "Jetpack Compose", "Flutter", "Swift", "Expo"],
      },
      {
        name: "On-device ML",
        items: ["Python", "PyTorch", "MLX", "ONNX", "OCR"],
      },
      {
        name: "Web & API",
        items: ["TypeScript", "Next.js", "NestJS", "FastAPI", "PostgreSQL", "Prisma"],
      },
      {
        name: "Ship & run",
        items: ["AWS", "Cloudflare", "Docker", "GitHub Actions"],
      },
    ],
  },
  contact: {
    kicker: "04 — Contact",
    heading: "Have a good problem? Let's build it.",
    sub: "Open to selected freelance projects, collaborations and thoughtful work.",
    copyEmail: "Copy email",
    copied: "Copied",
    copyFailed: "Select and copy",
    emailMe: "Email me",
  },
  footer: {
    built: "Designed and built by Thit Lwin.",
    rights: "© 2026 Thit Lwin",
    top: "Back to top",
  },
  caseStudy: {
    back: "All work",
    year: "Year",
    role: "Role",
    stack: "Stack",
    live: "Live",
    visit: "Visit live site",
    outcomeKicker: "Outcome",
    outcomeHeading: "What it adds up to.",
    galleryKicker: "Gallery",
    next: "Next case study",
  },
  notFound: {
    kicker: "404 — Page not found",
    heading: "This page is still a blank leaf.",
    body: "The page you were looking for has moved, or never existed at all.",
    cta: "Back to the work",
  },
} as const;
