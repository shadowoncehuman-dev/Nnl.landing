export const site = {
  name: "Nursing Alga Next",
  shortName: "NNL",
  tagline: "Learn. Practice. Progress.",
  description:
    "Nursing Alga Next is a structured nursing learning platform for courses, mock test series, study materials and exam-focused preparation for NORCET and nursing officer exams.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nursingalganext.com",
  locale: "en_IN",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/test-series", label: "Test Series" },
  { href: "/study-materials", label: "Study Materials" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const appConfig = {
  platform: "Android",
  minAndroid: "Android 8.0 and above",
  apkUrl: process.env.NEXT_PUBLIC_APP_APK_URL?.trim() || null,
  version: process.env.NEXT_PUBLIC_APP_VERSION?.trim() || null,
  size: process.env.NEXT_PUBLIC_APP_SIZE?.trim() || null,
  playStoreUrl: process.env.NEXT_PUBLIC_APP_PLAY_STORE_URL?.trim() || null,
} as const;

export const exams = [
  { name: "NORCET", note: "Nursing Officer Recruitment" },
  { name: "Nursing Officer", note: "State & central posts" },
  { name: "PGIMER", note: "Postgraduate institute" },
  { name: "SGPGI", note: "Lucknow" },
  { name: "ESIC", note: "Insurance medical services" },
  { name: "DSSSB", note: "Delhi nursing posts" },
] as const;

export type Course = {
  slug: string;
  title: string;
  category: "Foundation" | "Core" | "Advanced";
  level: string;
  lessons: number;
  hours: number;
  description: string;
  access: string;
  motif: "ecg" | "cells" | "pulse" | "grid" | "capsule" | "compass";
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: "fundamentals-of-nursing",
    title: "Fundamentals of Nursing",
    category: "Foundation",
    level: "Beginner friendly",
    lessons: 42,
    hours: 18,
    description:
      "Clinical basics, patient safety, documentation and the everyday procedures every nursing student is expected to know cold.",
    access: "Included with the app",
    motif: "pulse",
    featured: true,
  },
  {
    slug: "medical-surgical-nursing",
    title: "Medical-Surgical Nursing",
    category: "Core",
    level: "Core subject",
    lessons: 56,
    hours: 24,
    description:
      "Systems-based lectures that connect pathophysiology to assessment, intervention and exam-style clinical reasoning.",
    access: "Included with the app",
    motif: "ecg",
    featured: true,
  },
  {
    slug: "community-health-nursing",
    title: "Community Health Nursing",
    category: "Core",
    level: "Core subject",
    lessons: 38,
    hours: 16,
    description:
      "National health programmes, epidemiology and community assessment, organised for revision rather than rereading.",
    access: "Included with the app",
    motif: "grid",
  },
  {
    slug: "anatomy-and-physiology",
    title: "Anatomy & Physiology",
    category: "Foundation",
    level: "Beginner friendly",
    lessons: 44,
    hours: 19,
    description:
      "A visual, system-by-system walkthrough of structure and function — the base layer for every clinical subject.",
    access: "Free to start",
    motif: "cells",
  },
  {
    slug: "pharmacology-essentials",
    title: "Pharmacology Essentials",
    category: "Core",
    level: "Core subject",
    lessons: 36,
    hours: 15,
    description:
      "Drug classes, mechanisms, nursing considerations and high-yield comparisons presented in clean, memorable tables.",
    access: "Included with the app",
    motif: "capsule",
  },
  {
    slug: "nursing-management",
    title: "Nursing Management & Administration",
    category: "Advanced",
    level: "Advanced",
    lessons: 28,
    hours: 12,
    description:
      "Ward management, leadership, ethics and administration concepts for senior posts and nursing officer interviews.",
    access: "Included with the app",
    motif: "compass",
  },
];

export const courseCategories = ["All", "Foundation", "Core", "Advanced"] as const;

export type ExamSeries = {
  code: string;
  title: string;
  focus: string;
  format: string[];
};

export const testSeries: ExamSeries[] = [
  {
    code: "NORCET",
    title: "NORCET preparation",
    focus:
      "Full-syllabus coverage for AIIMS Nursing Officer recruitment, built around the pattern of the computer-based test.",
    format: ["Full-length mocks", "Sectional practice", "Detailed rationales"],
  },
  {
    code: "NO",
    title: "Nursing Officer exams",
    focus:
      "State and central nursing officer patterns, with subject-wise question banks and timed practice sets.",
    format: ["Exam-pattern mocks", "Subject drills", "Accuracy reports"],
  },
  {
    code: "PGIMER",
    title: "PGIMER preparation",
    focus:
      "Focused practice for PGIMER nursing recruitment, with clinical and community-health weighted sets.",
    format: ["Timed sets", "High-yield revision", "Attempt history"],
  },
  {
    code: "SGPGI",
    title: "SGPGI preparation",
    focus:
      "Structured mock tests and explanations aligned to the SGPGI nursing officer question style.",
    format: ["Mock tests", "Explanations", "Performance reports"],
  },
];

export const studyMaterialGroups = [
  {
    title: "Subject notes",
    description:
      "Condensed, revision-ready notes for each core nursing subject, written to be skimmed the night before a test.",
    items: ["Fundamentals", "Medical-surgical", "Community health", "Pharmacology"],
  },
  {
    title: "Quick revision",
    description:
      "One-page summaries, comparison tables and mnemonics for the facts that are easiest to forget under pressure.",
    items: ["Drug tables", "Normal values", "Procedure steps", "Mnemonics"],
  },
  {
    title: "Practice resources",
    description:
      "Question banks, previous-pattern sets and answer rationales that explain the reasoning, not just the result.",
    items: ["Question banks", "Pattern sets", "Rationales", "Bookmarks"],
  },
] as const;

export const features = [
  {
    id: "courses",
    title: "Online Courses",
    description:
      "Structured lectures, organised notes and a clear sequence — so you always know what to study next.",
    icon: "BookOpen",
  },
  {
    id: "tests",
    title: "Test Series",
    description:
      "Exam-oriented mock tests with rationales and reports that show where your preparation actually stands.",
    icon: "ClipboardCheck",
  },
  {
    id: "materials",
    title: "Study Materials",
    description:
      "Revision notes, comparison tables and high-yield summaries, kept in one organised place.",
    icon: "Library",
  },
  {
    id: "analytics",
    title: "Performance Analytics",
    description:
      "Track accuracy, speed and subject-wise strength so improvement is measurable, not a feeling.",
    icon: "ChartLine",
  },
  {
    id: "planning",
    title: "Daily Study Planning",
    description:
      "A realistic daily plan that turns a large syllabus into small, finishable sessions.",
    icon: "CalendarCheck",
  },
  {
    id: "mobile",
    title: "Mobile Learning",
    description:
      "The full learning experience on Android — lectures, tests and progress, wherever you are.",
    icon: "Smartphone",
  },
] as const;

export const whyNnl = [
  {
    title: "Structured, not scattered",
    description:
      "Every subject follows a deliberate sequence, so revision builds on understanding instead of replacing it.",
  },
  {
    title: "Built around the exam",
    description:
      "Practice mirrors the pacing, format and clinical reasoning expected in nursing officer and NORCET papers.",
  },
  {
    title: "Explanations that teach",
    description:
      "Each answer explains why the correct option is correct — and why the others are not.",
  },
  {
    title: "Progress you can see",
    description:
      "Accuracy trends, attempt history and subject breakdowns make your weak areas obvious.",
  },
  {
    title: "Designed for real schedules",
    description:
      "Short sessions and a daily plan that fits around shifts, college and clinical postings.",
  },
  {
    title: "One place for everything",
    description:
      "Courses, tests, notes and analytics live together, so nothing is lost between apps and notebooks.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Sample testimonial — replace with verified student feedback. The structured course order finally made revision feel manageable instead of endless.",
    role: "Sample learner",
    context: "B.Sc. Nursing · final year",
  },
  {
    quote:
      "Sample testimonial — replace with verified student feedback. Seeing accuracy by subject changed how I planned the last month of preparation.",
    role: "Sample learner",
    context: "Nursing officer aspirant",
  },
  {
    quote:
      "Sample testimonial — replace with verified student feedback. Short daily sessions fit around clinical duty, which is the only reason I stayed consistent.",
    role: "Sample learner",
    context: "Staff nurse · exam preparation",
  },
] as const;

export const faqs = [
  {
    q: "What is Nursing Alga Next?",
    a: "Nursing Alga Next (NNL) is a nursing education platform that brings structured courses, mock test series, study materials and progress tracking into one place. It is built for nursing students and nurses preparing for recruitment and competitive exams.",
  },
  {
    q: "How can I access the courses?",
    a: "Courses are organised inside the NNL app, with lectures, notes and a recommended study order. You can browse the course catalogue on this website to see what is covered before you start.",
  },
  {
    q: "How do I join a test series?",
    a: "Open the Test Series section in the app, choose your exam — such as NORCET, Nursing Officer, PGIMER or SGPGI — and start with a mock test or a sectional set. Every attempt is saved to your performance report.",
  },
  {
    q: "Is the Android application available?",
    a: "The Android app is the primary way to learn with NNL. When the current build is published, the download button on this site will point directly to the verified APK. Until then, you can join the launch list and we will let you know the moment it is ready.",
  },
  {
    q: "How can I download the app?",
    a: "Visit the Download page and use the Download Android App button. If a verified APK is available, it downloads directly to your phone; otherwise the page shows the launch-list form instead of a dead link. Android 8.0 and above is recommended.",
  },
  {
    q: "How can I contact support?",
    a: "Use the contact form on this site. Choose the topic closest to your question — courses, test series, the app or student support — and include enough detail for us to help in one reply.",
  },
] as const;

export const footerLinks = {
  platform: [
    { href: "/courses", label: "Courses" },
    { href: "/test-series", label: "Test Series" },
    { href: "/study-materials", label: "Study Materials" },
    { href: "/download", label: "Download App" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/login", label: "Student Access" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/refund", label: "Refund Policy" },
  ],
} as const;

export const stats = [
  { value: "6", label: "Structured subjects" },
  { value: "4", label: "Exam-focused series" },
  { value: "1", label: "Place for everything" },
] as const;
