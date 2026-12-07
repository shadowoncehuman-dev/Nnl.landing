export const site = {
  name: "Nursing Agla Live",
  shortName: "NAL",
  tagline: "Learn. Practice. Progress.",
  description:
    "Nursing Agla Live is a nursing learning platform for courses, mock test series, study materials and exam-focused preparation.",
  url: "https://nursingaglalive.com",
  locale: "en_IN",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/download", label: "Download App" },
] as const;

export const appConfig = {
  platform: "Android",
  minAndroid: "Android 8.0 and above",
  apkUrl: null,
  version: null,
  size: null,
  playStoreUrl: null,
} as const;

export const exams = [] as const;

export const footerLinks = {
  platform: [
    { href: "/courses", label: "Courses" },
    { href: "/test-series", label: "Test Series" },
    { href: "/study-materials", label: "Study Materials" },
    { href: "/download", label: "Download App" },
  ],
  company: [],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/refund", label: "Refund Policy" },
  ],
} as const;

export const stats = [] as const;
