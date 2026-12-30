export type Role = {
  company: string;
  product: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "myandemy.ai",
    product: "Japanese learning app with AI chat",
    period: "Oct 2025 — Jul 2026",
    location: "Remote",
    highlights: [
      "Built offline-first APIs and a Gemini-powered AI chat.",
      "Shipped the Android and iOS applications.",
      "Built the admin panel on a Supabase backend.",
    ],
    tags: ["Offline-first", "Gemini", "Supabase", "Admin panel"],
  },
  {
    company: "Gigger",
    product: "Music streaming platform",
    period: "Jun 2024 — Oct 2025",
    location: "Remote",
    highlights: [
      "Designed the UI/UX and integrated the streaming APIs.",
      "Built video streaming playback across the app.",
    ],
    tags: ["UI/UX", "API integration", "Video streaming"],
  },
  {
    company: "Ophir Golden Star",
    product: "Restaurant management system — POS for restaurants and bars",
    period: "Aug 2022 — Jun 2024",
    location: "Yangon",
    highlights: [
      "Built offline support for a point-of-sale that cannot stop when the connection does.",
      "Integrated receipt printers, APIs and realtime ordering between stations.",
      "Designed one UI/UX for desktop, tablet and mobile.",
    ],
    tags: ["POS", "Offline", "Printing", "Realtime"],
  },
  {
    company: "Foodburma",
    product: "Restaurants and hotels Google Map directory",
    period: "Jun 2022 — Aug 2022",
    location: "Myanmar",
    highlights: [
      "Integrated Google Maps, Google and Facebook sign-in, and an offline database.",
      "Added realtime notifications and the directory API.",
    ],
    tags: ["Google Maps", "Offline DB", "Realtime notifications"],
  },
  {
    company: "Star Grade Education",
    product: "Learning management system",
    period: "Apr 2022 — Jun 2022",
    location: "Myanmar",
    highlights: [
      "Built OTP login, realtime notifications and an alert timer.",
      "Shipped video streaming and downloads.",
      "Built a customized scientific calculator for lessons.",
    ],
    tags: ["OTP", "Video streaming", "LMS"],
  },
  {
    company: "Aohn Phwa",
    product: "Food ordering and delivery service",
    period: "Jan 2021 — Jul 2021",
    location: "Yangon",
    highlights: [
      "Integrated Google and Facebook sign-in, Google Maps and SMSPoh SMS.",
      "Built an offline database and the ordering API integration.",
    ],
    tags: ["Google Maps", "SMSPoh", "Offline DB"],
  },
];

export const openSource: { name: string; description: string }[] = [
  {
    name: "ai_commit",
    description: "Dart CLI that writes git commit messages with OpenAI.",
  },
  {
    name: "browser_data",
    description: "Dart package to retrieve data from the browser.",
  },
  {
    name: "direct_link",
    description: "Dart package that extracts a direct link from a URL to stream and download.",
  },
  {
    name: "js_packer",
    description: "Decoder for Dean Edwards’ JavaScript packer.",
  },
  {
    name: "lazy_string",
    description: "String helpers that save boilerplate for beginners and everyone else.",
  },
  {
    name: "name_plus",
    description: "Dart package that automatically increments conflicting file and directory names.",
  },
];

export const education = {
  school: "University of Computer Studies, Dawei (UCSD)",
  detail: "Computer Science — Third Year",
};
