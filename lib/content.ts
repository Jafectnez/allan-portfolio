export type CaseStudy = {
  id: string;
  period: string;
  title: string;
  summary: string;
  role: string;
  stack: string;
  outcome: string;
  /** Replace with a real diagram in /public and set `image` when ready. */
  imageLabel: string;
  image?: string;
};

export const profile = {
  name: "Allan Martínez",
  title: "Full Stack Developer",
  email: "Jafectnez@gmail.com",
  location: "Based in Honduras · UTC−6 · Remote",
  headline: ["I build the platform,", "not just the screens."],
  intro:
    "I'm a full stack developer who turns slow, tangled systems into clean ones. In six years I've taken a platform from 10-second loads to under one, moved legacy AngularJS and JavaScript code to TypeScript, and led a greenfield platform from the first commit to a team of eight.",
  linkedin: "https://www.linkedin.com/in/jafect-martinez/",
  github: "https://github.com/jafectnez",
  languages: "Spanish (native) · English (C1)",
};

export const stats = [
  { value: "6", label: "Years shipping" },
  { value: "<1s", label: "Load time, down from 10s+" },
  { value: "100+", label: "Features designed & shipped" },
  { value: "8", label: "Developers onboarded" },
];

export const cases: CaseStudy[] = [
  {
    id: "01",
    period: "Nov 2021 – Oct 2023",
    title: "Leading a greenfield platform from architecture to team",
    summary:
      "Led the technical design of a fully interconnected platform made of two frontends and two APIs: an admin panel to manage content and a consumer app to use it, each with its own API. Both run on an AWS infrastructure for authentication, database and background processing, and integrate with an external service as an optional layer. Trained the eight developers who joined.",
    role: "Lead Developer, Technical Design with PM/PO",
    stack: "Node.js · TypeScript · Apollo GraphQL · TypeORM · PostgreSQL · React · AWS",
    outcome: "Admin panel, consumer app and external service working as one connected platform",
    imageLabel: "Generic architecture illustration",
    image: "/diagrams/case-01.svg",
  },
  {
    id: "02",
    period: "Apr 2024 – Oct 2026",
    title: "Keeping a large product reliable: tests, fixes and 1:1 UI",
    summary:
      "Joined a multi-functional team on a mature product. Put automated end-to-end tests around the critical flows, cleared 100+ maintenance tasks across the SQL, GraphQL and JavaScript layers, and turned full Figma designs into pixel-matched components, using Claude Code to generate the boilerplate.",
    role: "Mid-Level Software Engineer, Full-Stack Labs",
    stack: "TypeScript · GraphQL · SQL · Nightwatch · Figma · Claude Code",
    outcome: "10+ views under automated tests · 100+ tasks completed",
    imageLabel: "Generic workflow illustration",
    image: "/diagrams/case-02.svg",
  },
  {
    id: "03",
    period: "Feb 2024 – Jan 2026",
    title: "Taking a platform from 10+ second loads to under one second",
    summary:
      "Took a legacy platform built on vanilla JavaScript, with more microservices than it needed and a lot of technical debt, and moved it to TypeScript on Next.js with a cleaner, more maintainable REST API on Firestore. Removed unused cloud services and optimized 30+ endpoints, taking load times from over 10 seconds to under 1, which made room for new heavy features without hurting performance.",
    role: "Full Stack Consultant",
    stack: "Next.js · TypeScript · Firestore",
    outcome: "Load time from 10s+ to under 1s · 30+ endpoints optimized",
    imageLabel: "Generic before and after illustration",
    image: "/diagrams/case-03.svg",
  },
  {
    id: "04",
    period: "Oct 2019 – Sep 2021",
    title: "Upgrading a legacy AngularJS platform and making courses real-time",
    summary:
      "Upgraded a legacy platform from AngularJS to Angular 10 on the frontend and from JavaScript to TypeScript on the backend. Then used Firebase Cloud Functions and Firebase Realtime Database to add real-time behavior to courses offered to the platform's users, so they could track their progress and earn badges and certificates along the way.",
    role: "Angular Developer",
    stack: "Angular 10 · TypeScript · Node.js · Firebase · Python · GCP",
    outcome: "20+ features made real-time; 50+ features shipped",
    imageLabel: "Generic upgrade and real-time illustration",
    image: "/diagrams/case-04.svg",
  },
];

export const experience = [
  { when: "Apr 2024 — Oct 2026", role: "Mid-Level Software Engineer", company: "Full-Stack Labs" },
  { when: "Feb 2024 — Jan 2026", role: "Full Stack Consultant", company: "Abstract Development Studio" },
  { when: "Nov 2021 — Oct 2023", role: "Full Stack Developer", company: "Sumadi" },
  { when: "Oct 2019 — Sep 2021", role: "Angular Developer", company: "Laureate International Universities" },
];

export const skills = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "GraphQL",
  "SQL / PostgreSQL",
  "Python",
  "AWS",
  "Google Cloud",
  "Claude Code",
];
