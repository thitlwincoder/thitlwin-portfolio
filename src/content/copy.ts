export type HeadlineLine = { text: string; accent?: boolean };

export const copy = {
  nav: {
    brand: "Thit Lwin Soe",
    skip: "Skip to content",
    home: "Thit Lwin Soe — home",
    work: "Work",
    about: "About",
    experience: "Experience",
    toolkit: "Toolkit",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Thit Lwin Soe — Senior Flutter Developer",
    headline: [
      { text: "Software for the" },
      { text: "way we read, learn", accent: true },
      { text: "& remember." },
    ] as HeadlineLine[],
    ctaWork: "View work",
    ctaContact: "Get in touch",
  },
  marquee: {
    items: [
      "Flutter & Dart",
      "Offline-first",
      "Myanmar-first",
      "Mobile & desktop",
      "On-device ML",
      "Full-stack",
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
    caption: "the desk where most of this was made",
    body: [
      "The ones that start with a real annoyance — Burmese text that renders wrong, a 267-page scanned book that should fit in a pocket, a restaurant till that can’t go offline mid-order. Since 2021 I’ve shipped Flutter apps for education, food delivery, music and restaurants, and I work across the stack when the job needs it: Kotlin and Compose, Swift, TypeScript and Next.js, Python and on-device ML.",
      "I care about apps that keep working on a patchy connection, interfaces that feel right from phone to desktop, and shipping small enough to measure what happened. Most of what I make starts as something I want to use myself.",
    ],
    facts: [
      { label: "Based in", value: "Myanmar" },
      { label: "Experience", value: "5+ years shipping Flutter apps" },
      { label: "Focus", value: "Mobile · Desktop · On-device ML" },
      { label: "Currently", value: "Building ThitKhet Reader & Momiyuri" },
    ],
  },
  experience: {
    kicker: "03 — Experience",
    heading: "Five years of apps in the real world.",
    note: "postcards from the road so far ↓",
    openSource: "Open source — Dart packages",
    education: "Education",
  },
  toolkit: {
    kicker: "04 — Toolkit",
    heading: "Tools I reach for.",
    groups: [
      {
        name: "Flutter & mobile",
        items: [
          "Flutter",
          "Dart",
          "Riverpod",
          "Bloc",
          "GetX",
          "Provider",
          "Kotlin",
          "Jetpack Compose",
          "Swift",
          "Expo",
        ],
      },
      {
        name: "Backend & services",
        items: [
          "Firebase",
          "Supabase",
          "REST",
          "WebSocket",
          "Google Maps",
          "OTP & SMS",
          "POS printing",
        ],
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
    kicker: "05 — Contact",
    heading: "Have a good problem? Let's build it.",
    sub: "Open to senior Flutter roles, selected freelance projects and collaborations.",
    copyEmail: "Copy email",
    copied: "Copied",
    copyFailed: "Select and copy",
    emailMe: "Email me",
    call: "Call",
  },
  footer: {
    built: "Designed and built by Thit Lwin Soe.",
    rights: "© 2026 Thit Lwin Soe",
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
    heading: "This page wandered off the path.",
    body: "The page you were looking for has moved, or never existed at all. Let’s head back to the trail.",
    cta: "Back to the work",
  },
} as const;
