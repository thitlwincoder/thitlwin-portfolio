import type { L, LList, Locale } from "@/content/lang";

export type HeadlineLine = { text: string; italic?: boolean };

export const copy = {
  nav: {
    brand: { en: "Thit Lwin", my: "သစ်လွင်" },
    skip: { en: "Skip to content", my: "အကြောင်းအရာသို့ ကျော်ရန်" },
    home: { en: "Thit Lwin — home", my: "သစ်လွင် — ပင်မ" },
    work: { en: "Work", my: "လက်ရာများ" },
    about: { en: "About", my: "ကျွန်တော်အကြောင်း" },
    toolkit: { en: "Toolkit", my: "ကိရိယာများ" },
    contact: { en: "Contact", my: "ဆက်သွယ်ရန်" },
    language: { en: "Language", my: "ဘာသာစကား" },
  },
  hero: {
    eyebrow: {
      en: "Thit Lwin — Software builder, Myanmar",
      my: "သစ်လွင် — ဆော့ဖ်ဝဲ ဖန်တီးသူ၊ မြန်မာ",
    },
    headline: {
      en: [
        { text: "Software for the" },
        { text: "way we read, learn", italic: true },
        { text: "& remember." },
      ],
      my: [
        { text: "ဖတ်ရှုတာ၊" },
        { text: "သင်ယူတာ၊" },
        { text: "မှတ်မိတာတွေအတွက်" },
        { text: "ဆော့ဖ်ဝဲ။" },
      ],
    } as Record<Locale, HeadlineLine[]>,
    sub: {
      en: "I'm Thit Lwin, a developer in Myanmar. I make offline-first reading apps, a JLPT learning platform written in Myanmar, and the on-device tools that hold them up.",
      my: "ကျွန်တော်က သစ်လွင်၊ မြန်မာနိုင်ငံက ဆော့ဖ်ဝဲ ဖန်တီးသူတစ်ယောက်ပါ။ အင်တာနက်မလိုဘဲ ဖတ်လို့ရတဲ့ စာအုပ်ဖတ်အက်ပ်၊ မြန်မာလို ရှင်းပြထားတဲ့ JLPT သင်ယူရေး ပလက်ဖောင်းနဲ့ ဒါတွေကို ထောက်ပံ့တဲ့ on-device နည်းပညာတွေကို ဖန်တီးပါတယ်။",
    },
    ctaWork: { en: "See selected work", my: "ရွေးချယ်ထားသော လက်ရာများ ကြည့်ရန်" },
    ctaContact: { en: "Get in touch", my: "ဆက်သွယ်ရန်" },
    status: {
      en: "Available for selected projects",
      my: "ရွေးချယ်ထားသော ပရောဂျက်များအတွက် လက်ခံနေသည်",
    },
    location: { en: "Myanmar", my: "မြန်မာ" },
    scroll: { en: "Scroll", my: "အောက်သို့" },
  },
  marquee: {
    items: [
      { en: "Offline-first", my: "အင်တာနက်မလိုဘဲ" },
      { en: "Myanmar-first", my: "မြန်မာစာ ဦးစားပေး" },
      { en: "Mobile", my: "မိုဘိုင်းအက်ပ်" },
      { en: "On-device ML", my: "On-device ML" },
      { en: "Full-stack", my: "Full-stack" },
      { en: "Editorial design", my: "ဂရုတစိုက် ဒီဇိုင်း" },
    ] satisfies L[],
  },
  work: {
    kicker: { en: "01 — Selected Work", my: "၀၁ — ရွေးချယ်ထားသော လက်ရာများ" },
    hint: {
      en: "Two projects, built end to end.",
      my: "အစအဆုံး ကိုယ်တိုင် ဖန်တီးထားတဲ့ ပရောဂျက် နှစ်ခု။",
    },
    viewCase: { en: "View case study", my: "အသေးစိတ် ကြည့်ရန်" },
  },
  about: {
    kicker: { en: "02 — About", my: "၀၂ — ကျွန်တော်အကြောင်း" },
    heading: {
      en: "I like the unglamorous problems.",
      my: "မထင်မရှား ပြဿနာတွေကို ဖြေရှင်းရတာ ကြိုက်တယ်။",
    },
    body: {
      en: [
        "The ones that start with a real annoyance — Burmese text that renders wrong, a 267-page scanned book that should fit in a pocket, a grammar explanation that only makes sense in English. I work across the stack to make those things work: Kotlin and Compose, Swift, Flutter, TypeScript and Next.js, Python and on-device ML.",
        "I ship small, measure what happened, and keep going. Most of what I make starts as something I want to use myself.",
      ],
      my: [
        "တကယ့် စိတ်ညစ်စရာလေးတွေကနေ စတင်တဲ့ ပြဿနာတွေပါ — မြန်မာစာ မှားယွင်းပြီး ပေါ်တာ၊ အိတ်ကပ်ထဲ ဆံ့သင့်တဲ့ ၂၆၇ မျက်နှာစာအုပ်၊ အင်္ဂလိပ်လိုမှ နားလည်ရတဲ့ grammar ရှင်းလင်းချက်တွေ။ ဒါတွေကို အလုပ်ဖြစ်အောင် ကျွန်တော် stack တစ်ခုလုံးမှာ လုပ်ပါတယ် — Kotlin နဲ့ Compose၊ Swift၊ Flutter၊ TypeScript နဲ့ Next.js၊ Python နဲ့ on-device ML။",
        "အသေးလေးကနေ စပြီး ဖြန့်ချိ၊ ရလဒ်ကို တိုင်းတာ၊ ဆက်လုပ်ပါတယ်။ ကျွန်တော် ဖန်တီးသမျှ အများစုက ကိုယ်တိုင် သုံးချင်တဲ့အရာကနေ စတင်ပါတယ်။",
      ],
    } satisfies LList,
    facts: [
      { label: { en: "Based in", my: "တည်နေရာ" }, value: { en: "Myanmar", my: "မြန်မာနိုင်ငံ" } },
      {
        label: { en: "Focus", my: "အာရုံစိုက်မှု" },
        value: {
          en: "Mobile · On-device ML · Full-stack",
          my: "မိုဘိုင်း · On-device ML · Full-stack",
        },
      },
      {
        label: { en: "Currently", my: "လက်ရှိ" },
        value: {
          en: "Building ThitKhet Reader & Momiyuri",
          my: "ThitKhet Reader နဲ့ Momiyuri ကို ဖန်တီးနေသည်",
        },
      },
      {
        label: { en: "Working", my: "လုပ်ဆောင်ပုံ" },
        value: {
          en: "Solo, and with small teams",
          my: "တစ်ဦးတည်း၊ နဲ့ အဖွဲ့ငယ်များနှင့်",
        },
      },
    ] satisfies { label: L; value: L }[],
  },
  toolkit: {
    kicker: { en: "03 — Toolkit", my: "၀၃ — ကိရိယာများ" },
    heading: { en: "Tools I reach for.", my: "အများဆုံး သုံးတဲ့ ကိရိယာများ။" },
    groups: [
      {
        name: { en: "Mobile", my: "မိုဘိုင်း" },
        items: ["Kotlin", "Jetpack Compose", "Flutter", "Swift", "Expo"],
      },
      {
        name: { en: "On-device ML", my: "On-device ML" },
        items: ["Python", "PyTorch", "MLX", "ONNX", "OCR"],
      },
      {
        name: { en: "Web & API", my: "Web နဲ့ API" },
        items: ["TypeScript", "Next.js", "NestJS", "FastAPI", "PostgreSQL", "Prisma"],
      },
      {
        name: { en: "Ship & run", my: "ဖြန့်ချိခြင်း" },
        items: ["AWS", "Cloudflare", "Docker", "GitHub Actions"],
      },
    ] satisfies { name: L; items: string[] }[],
  },
  contact: {
    kicker: { en: "04 — Contact", my: "၀၄ — ဆက်သွယ်ရန်" },
    heading: {
      en: "Have a good problem? Let's build it.",
      my: "စိတ်ဝင်စားဖို့ကောင်းတဲ့ ပြဿနာရှိလား။ အတူတူ ဖန်တီးကြရအောင်။",
    },
    sub: {
      en: "Open to selected freelance projects, collaborations and thoughtful work.",
      my: "ရွေးချယ်ထားသော freelance ပရောဂျက်များ၊ ပူးပေါင်းလုပ်ဆောင်မှုများအတွက် ဖွင့်ထားပါတယ်။",
    },
    copyEmail: { en: "Copy email", my: "အီးမေးလ် ကူးယူရန်" },
    copied: { en: "Copied", my: "ကူးယူပြီးပါပြီ" },
    copyFailed: { en: "Select and copy", my: "ကိုယ်တိုင် ကူးယူပါ" },
    emailMe: { en: "Email me", my: "အီးမေးလ်ပို့ရန်" },
  },
  footer: {
    built: { en: "Designed and built by Thit Lwin.", my: "ဒီဇိုင်းဆွဲပြီး ဖန်တီးသူ — သစ်လွင်။" },
    rights: { en: "© 2026 Thit Lwin", my: "© 2026 သစ်လွင်" },
    top: { en: "Back to top", my: "အပေါ်သို့" },
  },
  caseStudy: {
    back: { en: "All work", my: "လက်ရာများအားလုံး" },
    year: { en: "Year", my: "နှစ်" },
    role: { en: "Role", my: "တာဝန်" },
    stack: { en: "Stack", my: "နည်းပညာ" },
    live: { en: "Live", my: "တိုက်ရိုက်" },
    visit: { en: "Visit live site", my: "တိုက်ရိုက် ဝင်ကြည့်ရန်" },
    outcomeKicker: { en: "Outcome", my: "ရလဒ်" },
    outcomeHeading: { en: "What it adds up to.", my: "ရလဒ် အနှစ်ချုပ်။" },
    galleryKicker: { en: "Gallery", my: "ပုံများ" },
    next: { en: "Next case study", my: "နောက်ထပ် လက်ရာ" },
  },
  notFound: {
    kicker: { en: "404 — Page not found", my: "၄၀၄ — စာမျက်နှာ မတွေ့ပါ" },
    heading: {
      en: "This page is still a blank leaf.",
      my: "ဒီစာမျက်နှာက အလွတ်စာရွက်တစ်ခုပါ။",
    },
    body: {
      en: "The page you were looking for has moved, or never existed at all.",
      my: "သင်ရှာနေတဲ့ စာမျက်နှာ ရွေ့သွားတာ ဒါမှမဟုတ် ဘယ်တုန်းကမှ မရှိခဲ့တာပါ။",
    },
    cta: { en: "Back to the work", my: "လက်ရာများဆီ ပြန်သွားရန်" },
  },
} as const;
