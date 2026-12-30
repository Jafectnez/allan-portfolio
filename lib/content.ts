export type Lang = "en" | "es";

export type CaseStudy = {
  id: string;
  period: string;
  title: string;
  summary: string;
  role: string;
  stack: string;
  outcome: string;
  imageLabel: string;
  image?: string;
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  role: string;
  stack: string;
  outcome: string;
  imageLabel: string;
  image: string;
  demo: { url: string; accounts: { label?: string; user: string; password: string }[] };
};

export type Content = {
  meta: { title: string; description: string };
  ui: {
    mainNav: string;
    nav: { work: string; project: string; experience: string; contact: string };
    switchLang: { text: string; href: string; lang: Lang; label: string };
    readCases: string;
    highlights: string;
    selectedWork: string;
    personalProject: string;
    demoLabel: string;
    demoOpen: string;
    userLabel: string;
    passwordLabel: string;
    caseLabel: string;
    roleLabel: string;
    stackLabel: string;
    outcomeLabel: string;
    experience: string;
    contactLabel: string;
    cta: string;
    cv: { label: string; href: string };
    portraitAlt: string;
  };
  profile: {
    name: string;
    title: string;
    email: string;
    location: string;
    headline: [string, string];
    intro: string;
    linkedin: string;
    github: string;
    languages: string;
  };
  stats: { value: string; label: string }[];
  cases: CaseStudy[];
  projects: Project[];
  experience: { when: string; role: string; company: string }[];
  skills: string[];
};

const shared = {
  name: "Allan Martinez",
  email: "Jafectnez@gmail.com",
  linkedin: "https://www.linkedin.com/in/jafect-martinez/",
  github: "https://github.com/jafectnez",
  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "SQL",
    "React",
    "Next.js",
    "Angular",
    "Node.js",
    "GraphQL",
    "REST",
    "PostgreSQL",
    "Firestore",
    "AWS (S3, Lambda, SQS, SNS, Cognito)",
    "Google Cloud (Cloud Run, Cloud Functions, Cloud Storage)",
    "Jest",
    "Vitest",
    "Nightwatch",
    "Docker",
    "GitHub Actions",
    "Claude Code",
  ],
};

const en: Content = {
  meta: {
    title: `${shared.name} | Full Stack Developer`,
    description:
      "Full stack developer with 7 years of experience in TypeScript, Node.js and React, across legacy systems, multi-service backends and micro frontends.",
  },
  ui: {
    mainNav: "Main",
    nav: { work: "01 Work", project: "02 Projects", experience: "03 Experience", contact: "04 Contact" },
    switchLang: { text: "ES", href: "/es", lang: "es", label: "Ver en español" },
    readCases: "Read the case studies →",
    highlights: "Highlights",
    selectedWork: "Selected work",
    personalProject: "Personal projects",
    demoLabel: "Live demo",
    demoOpen: "Open the demo →",
    userLabel: "User",
    passwordLabel: "Password",
    caseLabel: "Case",
    roleLabel: "Role",
    stackLabel: "Stack",
    outcomeLabel: "Outcome",
    experience: "Experience & Education",
    contactLabel: "04 Contact",
    cta: "Let's build something →",
    cv: { label: "Download CV", href: "/Allan-Martinez-CV-en.pdf" },
    portraitAlt: "Portrait of",
  },
  profile: {
    name: shared.name,
    title: "Full Stack Developer",
    email: shared.email,
    location: "Based in Honduras · UTC−6 · Remote",
    headline: ["I build the platform,", "not just the screens."],
    intro:
      "I'm a full stack developer with 7 years of experience in TypeScript, Node.js and React. I've led the technical design of a greenfield platform, modernized legacy systems (cutting load times from over 10 seconds to under 1) and trained eight developers. I use Claude Code as an AI agent in my development workflow, for example to turn Figma designs into component boilerplate.",
    linkedin: shared.linkedin,
    github: shared.github,
    languages: "Spanish (native) · English (C1)",
  },
  stats: [
    { value: "7", label: "Years shipping" },
    { value: "<1s", label: "Load time, down from 10s+" },
    { value: "100+", label: "Maintenance tasks cleared" },
    { value: "8", label: "Developers trained" },
  ],
  cases: [
    {
      id: "01",
      period: "Feb 2024 – Jan 2026",
      title: "Taking a platform from 10+ second loads to under one second",
      summary:
        "Took a legacy platform built on vanilla JavaScript, with more microservices than it needed and a lot of technical debt, and moved it to TypeScript on Next.js with a cleaner, more maintainable REST API on Firestore. Removed unused cloud services and optimized 30+ endpoints, taking load times from over 10 seconds to under 1, which made room for new heavy features without hurting performance.",
      role: "Full Stack Developer Consultant",
      stack: "Next.js · TypeScript · Firestore",
      outcome: "Load time from 10s+ to under 1s · 30+ endpoints optimized",
      imageLabel: "Generic before and after illustration",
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
      period: "Nov 2021 – Oct 2023",
      title: "Leading a greenfield platform from architecture to team",
      summary:
        "Led the technical design of a fully interconnected platform made of two frontends and two APIs: an admin panel to manage content and a consumer app to use it, each with its own API. Both run on an AWS infrastructure for authentication, database and background processing, and integrate with an external service as an optional layer. Trained the eight developers who joined.",
      role: "Lead Developer, Technical Design with PM/PO",
      stack: "Node.js · TypeScript · Apollo GraphQL · TypeORM · PostgreSQL · React · AWS",
      outcome: "Admin panel, consumer app and external service working as one connected platform",
      imageLabel: "Generic architecture illustration",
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
  ],
  projects: [
  {
    id: "eduplatform",
    tag: "Personal project",
    title: "EduPlatform: a multi-institution platform to run schools",
    summary:
      "A SaaS platform for schools to manage branches, enrollment, grades and cycles, with data isolated per institution. Its highlight is a backtracking schedule generator that avoids teacher conflicts across sections: it creates a draft, you review it and activate it, and the previous schedule is kept as history.",
    role: "Design and full stack development (personal project)",
    stack: "Next.js · TypeScript · PostgreSQL (RLS) · Better Auth · Vitest · GitHub Actions · Vercel · Neon",
    outcome: "Schedule generator with draft, review and activation · live demo with 2 institutions (es/en)",
    imageLabel: "Generic illustration of the schedule generator and the school cycle",
    image: "/diagrams/case-05.svg",
    demo: {
      url: "https://mycollege.eduplatform-client.jafectnez.dev",
      accounts: [{ user: "principal@mycollege.eduplatform-client.jafectnez.dev", password: "123456789" }],
    },
  },
  {
    id: "products-lister",
    tag: "Personal project",
    title: "Products Lister: a catalog with cash and credit prices",
    summary:
      "A web app for a business to manage its catalog and instantly look up each product's cash and credit price. Employees can only view; admins manage everything and download a report. On a phone, scanning a barcode finds a product right away. Permissions live in the database, not just in the interface.",
    role: "Design and full stack development (personal project)",
    stack: "Next.js · TypeScript · Supabase (Auth and PostgreSQL) · Tailwind CSS · ZXing · Vercel",
    outcome: "Barcode search from the phone · downloadable report · permissions verified with database tests",
    imageLabel: "Generic illustration of the product list, barcode scan and roles",
    image: "/diagrams/case-06.svg",
    demo: {
      url: "https://products-lister.jafectnez.dev",
      accounts: [
        { label: "Admin", user: "admin@products-lister.com", password: "asd.456" },
        { label: "Employee", user: "empleado@products-lister.com", password: "asd.456" },
      ],
    },
  },
  ],
  experience: [
    { when: "Apr 2024 – Oct 2026", role: "Mid-Level Software Engineer", company: "Full-Stack Labs" },
    { when: "Feb 2024 – Jan 2026", role: "Full Stack Developer Consultant", company: "Abstract Development Studio S.A." },
    { when: "Nov 2021 – Oct 2023", role: "Full Stack Developer", company: "Sumadi" },
    { when: "Oct 2019 – Sep 2021", role: "Angular Developer", company: "Laureate International Universities" },
    { when: "2020", role: "Bachelor's Degree in Systems Engineering", company: "Universidad Nacional Autónoma de Honduras" },
  ],
  skills: shared.skills,
};

const es: Content = {
  meta: {
    title: `${shared.name} | Desarrollador Full Stack`,
    description:
      "Desarrollador full stack con 7 años de experiencia en TypeScript, Node.js y React, en sistemas heredados, backends de varios servicios y micro frontends.",
  },
  ui: {
    mainNav: "Principal",
    nav: { work: "01 Trabajo", project: "02 Proyectos", experience: "03 Experiencia", contact: "04 Contacto" },
    switchLang: { text: "EN", href: "/", lang: "en", label: "View in English" },
    readCases: "Leer los casos →",
    highlights: "Destacados",
    selectedWork: "Trabajo seleccionado",
    personalProject: "Proyectos personales",
    demoLabel: "Demo en línea",
    demoOpen: "Abrir la demo →",
    userLabel: "Usuario",
    passwordLabel: "Contraseña",
    caseLabel: "Caso",
    roleLabel: "Rol",
    stackLabel: "Stack",
    outcomeLabel: "Resultado",
    experience: "Experiencia y educación",
    contactLabel: "04 Contacto",
    cta: "Construyamos algo →",
    cv: { label: "Descargar CV", href: "/Allan-Martinez-CV-es.pdf" },
    portraitAlt: "Retrato de",
  },
  profile: {
    name: shared.name,
    title: "Desarrollador Full Stack",
    email: shared.email,
    location: "Desde Honduras · UTC−6 · Remoto",
    headline: ["Construyo la plataforma,", "no solo las pantallas."],
    intro:
      "Soy un desarrollador full stack con 7 años de experiencia en TypeScript, Node.js y React. He liderado el diseño técnico de una plataforma desde cero, modernizado sistemas heredados (bajando los tiempos de carga de más de 10 segundos a menos de 1) y capacitado a ocho desarrolladores. Uso Claude Code como agente de IA en mi flujo de desarrollo, por ejemplo para convertir diseños de Figma en el código base de componentes.",
    linkedin: shared.linkedin,
    github: shared.github,
    languages: "Español (nativo) · Inglés (C1)",
  },
  stats: [
    { value: "7", label: "Años entregando" },
    { value: "<1s", label: "Tiempo de carga, antes 10s+" },
    { value: "100+", label: "Tareas de mantenimiento resueltas" },
    { value: "8", label: "Desarrolladores capacitados" },
  ],
  cases: [
    {
      id: "01",
      period: "Feb 2024 – Ene 2026",
      title: "Llevando una plataforma de más de 10 segundos de carga a menos de uno",
      summary:
        "Tomé una plataforma heredada en JavaScript puro, con más microservicios de los necesarios y mucha deuda técnica, y la llevé a TypeScript sobre Next.js con una API REST más limpia y mantenible sobre Firestore. Eliminé servicios en la nube sin uso y optimicé más de 30 endpoints, bajando los tiempos de carga de más de 10 segundos a menos de 1, lo que abrió espacio para nuevas funciones pesadas sin afectar el rendimiento.",
      role: "Consultor Desarrollador Full Stack",
      stack: "Next.js · TypeScript · Firestore",
      outcome: "Carga de más de 10s a menos de 1s · 30+ endpoints optimizados",
      imageLabel: "Ilustración genérica de antes y después",
      image: "/diagrams/case-01-es.svg",
    },
    {
      id: "02",
      period: "Abr 2024 – Oct 2026",
      title: "Mantener un producto grande confiable: pruebas, correcciones y UI 1:1",
      summary:
        "Me uní a un equipo multifuncional en un producto maduro. Puse pruebas automatizadas de extremo a extremo alrededor de los flujos críticos, resolví más de 100 tareas de mantenimiento en las capas de SQL, GraphQL y JavaScript, y convertí diseños completos de Figma en componentes idénticos al diseño, usando Claude Code para generar el código base.",
      role: "Ingeniero de Software Mid-Level, Full-Stack Labs",
      stack: "TypeScript · GraphQL · SQL · Nightwatch · Figma · Claude Code",
      outcome: "10+ vistas con pruebas automatizadas · 100+ tareas completadas",
      imageLabel: "Ilustración genérica del flujo de trabajo",
      image: "/diagrams/case-02-es.svg",
    },
    {
      id: "03",
      period: "Nov 2021 – Oct 2023",
      title: "Liderando una plataforma desde cero: de la arquitectura al equipo",
      summary:
        "Lideré el diseño técnico de una plataforma totalmente interconectada, formada por dos frontends y dos APIs: un panel de administración para gestionar contenido y una app de consumo para usarlo, cada uno con su propia API. Ambas corren sobre infraestructura AWS para autenticación, base de datos y procesamiento en segundo plano, y se integran con un servicio externo como capa opcional. Capacité a los ocho desarrolladores que se unieron.",
      role: "Desarrollador Líder, Diseño Técnico con PM/PO",
      stack: "Node.js · TypeScript · Apollo GraphQL · TypeORM · PostgreSQL · React · AWS",
      outcome: "Panel de administración, app de consumo y servicio externo funcionando como una sola plataforma conectada",
      imageLabel: "Ilustración genérica de arquitectura",
      image: "/diagrams/case-03-es.svg",
    },
    {
      id: "04",
      period: "Oct 2019 – Sep 2021",
      title: "Actualizando una plataforma AngularJS heredada y llevando los cursos a tiempo real",
      summary:
        "Actualicé una plataforma heredada de AngularJS a Angular 10 en el frontend y de JavaScript a TypeScript en el backend. Luego usé Firebase Cloud Functions y Firebase Realtime Database para dar comportamiento en tiempo real a los cursos de los usuarios de la plataforma, para que pudieran seguir su progreso y ganar insignias y certificados en el camino.",
      role: "Desarrollador Angular",
      stack: "Angular 10 · TypeScript · Node.js · Firebase · Python · GCP",
      outcome: "20+ funciones en tiempo real; 50+ funciones entregadas",
      imageLabel: "Ilustración genérica de actualización y tiempo real",
      image: "/diagrams/case-04-es.svg",
    },
  ],
  projects: [
  {
    id: "eduplatform",
    tag: "Proyecto personal",
    title: "EduPlatform: una plataforma multi-institución para gestionar colegios",
    summary:
      "Plataforma SaaS para que colegios gestionen sucursales, matrícula, notas y ciclos, con datos aislados por institución. Su atractivo es un generador de horarios con backtracking que evita choques de maestros entre secciones: genera un borrador, lo revisas y lo activas, y el horario anterior queda como historial.",
    role: "Diseño y desarrollo full stack (proyecto personal)",
    stack: "Next.js · TypeScript · PostgreSQL (RLS) · Better Auth · Vitest · GitHub Actions · Vercel · Neon",
    outcome: "Generador de horarios con borrador, revisión y activación · demo con 2 instituciones (es/en)",
    imageLabel: "Ilustración genérica del generador de horarios y el ciclo escolar",
    image: "/diagrams/case-05-es.svg",
    demo: {
      url: "https://micolegio.eduplatform-client.jafectnez.dev",
      accounts: [{ user: "director@micolegio.eduplatform-client.jafectnez.dev", password: "123456789" }],
    },
  },
  {
    id: "products-lister",
    tag: "Proyecto personal",
    title: "Products Lister: catálogo con precios de contado y a crédito",
    summary:
      "App web para que un negocio gestione su catálogo y consulte al instante el precio de contado y a crédito de cada producto. Los empleados solo consultan; los administradores lo gestionan todo y descargan un reporte. Desde el celular se escanea el código de barras para encontrar un producto al momento. Los permisos viven en la base de datos, no solo en la interfaz.",
    role: "Diseño y desarrollo full stack (proyecto personal)",
    stack: "Next.js · TypeScript · Supabase (Auth y PostgreSQL) · Tailwind CSS · ZXing · Vercel",
    outcome: "Búsqueda por código de barras desde el celular · reporte descargable · permisos verificados con pruebas en la base",
    imageLabel: "Ilustración genérica de la lista de productos, el escaneo de código de barras y los roles",
    image: "/diagrams/case-06-es.svg",
    demo: {
      url: "https://products-lister.jafectnez.dev",
      accounts: [
        { label: "Admin", user: "admin@products-lister.com", password: "asd.456" },
        { label: "Empleado", user: "empleado@products-lister.com", password: "asd.456" },
      ],
    },
  },
  ],
  experience: [
    { when: "Abr 2024 – Oct 2026", role: "Ingeniero de Software Mid-Level", company: "Full-Stack Labs" },
    { when: "Feb 2024 – Ene 2026", role: "Consultor Desarrollador Full Stack", company: "Abstract Development Studio S.A." },
    { when: "Nov 2021 – Oct 2023", role: "Desarrollador Full Stack", company: "Sumadi" },
    { when: "Oct 2019 – Sep 2021", role: "Desarrollador Angular", company: "Laureate International Universities" },
    { when: "2020", role: "Ingeniería en Sistemas", company: "Universidad Nacional Autónoma de Honduras" },
  ],
  skills: shared.skills,
};

export const content: Record<Lang, Content> = { en, es };
