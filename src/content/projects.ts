export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectSection = {
  id: string;
  kicker: string;
  title: string;
  body: string[];
  image: ProjectImage;
};

export type ProjectOutcome = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Native-script name, shown beside the title as a quiet aside. */
  titleAlt?: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  /** Per-project accent used on its case study page. */
  accent: string;
  liveUrl: string;
  liveLabel: string;
  cover: ProjectImage;
  intro: string;
  sections: ProjectSection[];
  outcome: ProjectOutcome[];
  gallery: ProjectImage[];
};

const img = (src: string, alt: string, width = 1080, height = 1350): ProjectImage => ({
  src,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "thitkhet-reader",
    index: "01",
    title: "ThitKhet Reader",
    titleAlt: "သစ်ခက်",
    tagline: "An offline-first, Myanmar-first ebook reader.",
    year: "2026 — Now",
    role: "Product, design & engineering",
    stack: ["Flutter", "Kotlin", "Jetpack Compose", "FastAPI", "AWS"],
    accent: "#35705a",
    liveUrl: "https://thitkhet.pages.dev",
    liveLabel: "thitkhet.pages.dev",
    cover: img(
      "/work/thitkhet/cover.jpg",
      "The ThitKhet Reader home screen on a phone, showing recently read books, authors and recommendations.",
    ),
    intro:
      "A reader built for Burmese first: every book, bookmark and highlight stays on the device, the interface speaks Myanmar before English, and nothing asks you to make an account.",
    sections: [
      {
        id: "problem",
        kicker: "01 — The problem",
        title: "Reading in Burmese shouldn’t be this hard.",
        body: [
          "Most ebook apps treat Myanmar as an afterthought: broken word breaks, missing script shaping, and a preference for accounts and sync before you can open your first page.",
          "And the books people actually read — scanned PDFs, old novels, shared EPUBs — are large, irregular, and often arrive over links that don’t load when you need them.",
        ],
        image: img(
          "/work/thitkhet/details.jpg",
          "Book details in ThitKhet Reader, with cover art and reading progress.",
        ),
      },
      {
        id: "built",
        kicker: "02 — What I built",
        title: "One library that works in both worlds.",
        body: [
          "Open an EPUB or PDF from the file picker or share sheet and it becomes part of a local library — covers extracted, duplicates caught, reading position saved. Highlights turn into shareable quote cards, and any chapter can be read aloud with background playback.",
          "The shipped iOS and web app is Flutter, with a Telegram Mini App and a Python bot on AWS: send the bot a book and it lands in your library, or ask it to send a chapter’s audio to your chat.",
          "Android is a clean-room rebuild in Kotlin and Jetpack Compose — Room with full-text search, Readium for EPUB and PDF, Media3 for audio, Hilt for wiring, and a home-screen widget that reopens the book you were reading.",
        ],
        image: img(
          "/work/thitkhet/reader.jpg",
          "The ThitKhet Reader reading view with Burmese text, page position and playback controls.",
        ),
      },
      {
        id: "details",
        kicker: "03 — In the details",
        title: "Myanmar first, down to the fonts.",
        body: [
          "Burmese is the home locale and English the fallback — including framework strings, so buttons and dialogs don’t slip back to English. Noto Sans and Noto Sans Myanmar ship with the app so mixed-script titles render correctly.",
          "Under the hood: Clean Architecture with ViewModel and StateFlow on Android, baseline profiles and Macrobenchmarks as the performance gate, and a sync-free data design where the only network calls are the book catalogue and the optional Telegram relay.",
        ],
        image: img(
          "/work/thitkhet/listen.jpg",
          "The ThitKhet Reader audio player with chapter playback and speed controls.",
        ),
      },
    ],
    outcome: [
      { value: "0", label: "accounts required to read" },
      { value: "3", label: "surfaces: Android, iOS, web" },
      { value: "my", label: "home locale, English fallback" },
      { value: "1", label: "local database, no sync server to go down" },
    ],
    gallery: [
      img(
        "/work/thitkhet/reader.jpg",
        "The ThitKhet Reader reading view with Burmese text and playback controls.",
      ),
      img(
        "/work/thitkhet/listen.jpg",
        "The ThitKhet Reader audio player with chapter playback and speed controls.",
      ),
      img(
        "/work/thitkhet/details.jpg",
        "Book details in ThitKhet Reader with cover art and reading progress.",
      ),
    ],
  },
  {
    slug: "momiyuri",
    index: "02",
    title: "Momiyuri",
    tagline: "A JLPT N5–N1 learning platform, written in Myanmar.",
    year: "2026 — Now",
    role: "Design & full-stack engineering",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Expo"],
    accent: "#b4452f",
    liveUrl: "https://www.momiyuri.com",
    liveLabel: "momiyuri.com",
    cover: img(
      "/work/momiyuri/cover.jpg",
      "The Momiyuri home screen on a phone, showing the N5 level card and study sections.",
      780,
      1620,
    ),
    intro:
      "Five JLPT levels, one mobile-first place to learn them — vocabulary cards, grammar guides, kanji stroke order, mock tests and games, with explanations that speak Myanmar first.",
    sections: [
      {
        id: "problem",
        kicker: "01 — The problem",
        title: "JLPT tools weren’t built for Myanmar learners.",
        body: [
          "The best JLPT resources explain grammar in English, assume a laptop, and scatter progress across a dozen tabs. A learner in Myanmar often studies on a phone, pays for data by the gigabyte, and thinks in Burmese.",
          "What they need is one place that works on a phone, feels fast on a patchy connection, and explains the hard parts — nuance, common mistakes, example sentences — in the language they already think in.",
        ],
        image: img(
          "/work/momiyuri/vocabulary.jpg",
          "Momiyuri vocabulary groups sorted by kana, with the N5 word count.",
        ),
      },
      {
        id: "built",
        kicker: "02 — What I built",
        title: "A learner app, a content studio, and the API between them.",
        body: [
          "The learner app is mobile-first Next.js: vocabulary cards grouped by kana, grammar guides with nuance and common-mistake sections, kanji stroke order, reading and listening practice, and full JLPT-style mock tests scored against the official section pass marks.",
          "A separate content studio lets admins author and publish vocabulary, grammar, kanji, papers and popups. Behind both sits a NestJS API with PostgreSQL and Prisma — auth with rotating refresh tokens, spaced review, practice sessions, leaderboards, subscriptions and a guest mode that lets anyone try a drill without an account.",
          "The same product ships as an Android app in Expo and React Native, sharing the API client, types, validations, strokes and i18n dictionaries with the web app.",
        ],
        image: img(
          "/work/momiyuri/mock-test.jpg",
          "Momiyuri mock test papers, with timed sections for vocabulary, grammar, reading and listening.",
        ),
      },
      {
        id: "details",
        kicker: "03 — In the details",
        title: "Myanmar-first is a data rule, not a translation layer.",
        body: [
          "Vocabulary meanings, grammar explanations and example translations are stored in Myanmar only — there is no English column to fall back to. Interface strings switch between English and Myanmar, while Japanese study content stays Japanese.",
          "The web app caches public content in IndexedDB so returning to a lesson doesn’t spend data, and the Android client routes everything through the learner site because the API host is blocked on some Myanmar networks. Seasonal themes, kana and kanji stroke data from KanjiVG, and speech playback all run from the same shared packages.",
        ],
        image: img(
          "/work/momiyuri/kanji.jpg",
          "A Momiyuri kanji detail page with stroke order and common words.",
        ),
      },
    ],
    outcome: [
      { value: "5", label: "JLPT levels, N5 through N1" },
      { value: "3", label: "apps: learner, studio, API" },
      { value: "my", label: "explanations written in Myanmar first" },
      { value: "0", label: "accounts needed to try a guest drill" },
    ],
    gallery: [
      img(
        "/work/momiyuri/vocabulary.jpg",
        "Momiyuri vocabulary groups sorted by kana, with the N5 word count.",
      ),
      img("/work/momiyuri/mock-test.jpg", "Momiyuri mock test papers and timed sections."),
      img("/work/momiyuri/kanji.jpg", "A Momiyuri kanji detail page with stroke order."),
      img("/work/momiyuri/games.jpg", "Momiyuri games: leaf catcher, 60-second sprint and listen and pick."),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
