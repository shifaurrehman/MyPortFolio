// ---------------------------------------------------------------------------
// Portfolio content — single source of truth.
// Keep this file free of UI concerns; components read from it.
// ---------------------------------------------------------------------------
import profilePhoto from "./assets/myPic.jpeg";

// ----- Profile -------------------------------------------------------------

export const profile = {
  name: "Shifa Ur Rehman",
  title: "Software Engineer",
  location: "Lahore, Pakistan",
  photo: profilePhoto,
  github: "https://github.com/shifaurrehman",
  linkedin: "https://www.linkedin.com/in/shifa-ur-rehman-0a1b44321/",
};

// ----- Navigation ------------------------------------------------------------

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// ----- Hero ------------------------------------------------------------------

export const hero = {
  eyebrow: "Software Engineer · Full-Stack Product Development",
  heading: "Building Software Products From Mobile to Backend.",
  description:
    "I'm Shifa Ur Rehman, a Software Engineer experienced in building production applications across mobile, web, and backend systems. I work with React Native, React, Next.js, Laravel, NestJS, and PostgreSQL to develop end-to-end software features.",
  primaryCta: { label: "View My Work", target: "#projects" },
  secondaryCta: { label: "Get In Touch", target: "#contact" },
  cvCta: { label: "Download CV", href: "/resume.pdf" },
};

// ----- About -----------------------------------------------------------------

export const about = {
  paragraphs: [
    "I'm a Software Engineer with hands-on experience building and maintaining production applications across mobile, web, and backend systems.",
    "My experience spans mobile application development with React Native, web application development with React and Next.js, backend engineering with Laravel and NestJS, and relational database work with PostgreSQL. I've worked on end-to-end feature development — taking functionality across different layers of an application, from mobile and web interfaces to backend APIs, business logic, and database integration.",
    "I enjoy solving real-world engineering problems, designing maintainable software, improving application performance, and building reliable products.",
  ],
  focusAreas: [
    {
      title: "Mobile Development",
      description:
        "Cross-platform applications in React Native — native integrations, camera, geolocation, and offline support.",
    },
    {
      title: "Frontend Development",
      description:
        "Web applications with React and Next.js — reusable components, state management, and API integration.",
    },
    {
      title: "Backend Development",
      description:
        "APIs and business logic with Laravel and NestJS — validation, workflows, and production maintenance.",
    },
    {
      title: "Database Engineering",
      description:
        "PostgreSQL — relational modeling, queries, and the persistence layer behind production features.",
    },
  ],
};

// ----- Experience -------------------------------------------------------------

export const experience = {
  role: "Software Engineer",
  company: "Khired Networks",
  date: "July 2024 – Present",
  location: "Lahore, Pakistan",
  summary: [
    "I joined Khired Networks in July 2024 as a Trainee and progressively expanded my engineering responsibilities. My work initially focused on React Native mobile application development; from March 2026 onward, I also became involved in React frontend and Laravel backend development.",
    "Most of my work centers on Smart Workforce (SWF), a production workforce-management platform. I contribute to it across the mobile app, the web frontend, and the backend — developing complete features, integrating clients with APIs, and maintaining application functionality in production.",
  ],
  disciplines: [
    {
      title: "Mobile Application Development",
      points: [
        "Developed and maintained production React Native applications.",
        "Upgraded React Native from 0.74 to 0.77 and subsequently to 0.86, working with React Native CLI and the New Architecture.",
        "Built camera-based functionality with VisionCamera, including facial scanning and liveness anti-spoofing.",
        "Developed geofencing-based employee shift sign-in and sign-out, with mock-location detection.",
        "Developed custom native iOS functionality using Swift.",
        "Implemented QR-based employee sign-in.",
        "Implemented and maintained push notifications using Firebase Cloud Messaging and Notifee.",
        "Integrated Firebase Crashlytics for crash monitoring.",
      ],
    },
    {
      title: "Frontend Development",
      points: [
        "Developed and maintained web application features using React.",
        "Built and maintained reusable frontend components.",
        "Integrated frontend functionality with backend APIs.",
        "Worked on leave-management features across the web and mobile applications.",
        "Contributed to frontend state management and application workflows.",
        "Improved existing application functionality and resolved production issues.",
      ],
    },
    {
      title: "Backend Development",
      points: [
        "Contributed to backend application development using Laravel.",
        "Implemented and maintained API functionality.",
        "Worked with application business logic and request validation.",
        "Developed and maintained backend functionality supporting mobile and web features.",
        "Participated in backend debugging, maintenance, and integration.",
      ],
    },
    {
      title: "Database & Integration",
      points: [
        "Worked with PostgreSQL — relational data and application persistence.",
        "Integrated frontend and mobile applications with backend APIs.",
        "Contributed to complete features involving frontend interfaces, backend processing, and database operations.",
      ],
    },
  ],
  stack: [
    "React Native",
    "React.js",
    "JavaScript",
    "TypeScript",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "Redux",
    "Axios",
    "Firebase",
    "VisionCamera",
    "Swift",
    "Android",
    "iOS",
    "Git",
  ],
};

// ----- Skills ------------------------------------------------------------------

export const skillGroups = [
  {
    title: "Mobile Application Development",
    skills: [
      "React Native",
      "React Native CLI",
      "Expo",
      "JavaScript",
      "TypeScript",
      "Redux Toolkit",
      "Redux Saga",
      "React Navigation",
      "React Native New Architecture",
      "Native Android & iOS Integrations",
      "Swift",
      "VisionCamera",
      "Firebase",
      "Push Notifications",
      "Geolocation",
      "Geofencing",
      "Offline-First Architecture",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "NativeWind",
      "Redux",
      "REST API Integration",
      "Responsive Application Development",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Laravel",
      "PHP",
      "NestJS",
      "Node.js",
      "REST API Development",
      "Application Business Logic",
      "API Validation & Integration",
    ],
  },
  {
    title: "Database Engineering",
    skills: [
      "PostgreSQL",
      "Relational Database Design",
      "SQL",
      "Database Relationships",
      "Data Modeling",
      "Query Fundamentals",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Firebase",
      "Firebase Crashlytics",
      "Android Studio",
      "Xcode",
      "VS Code",
    ],
  },
];

// ----- Projects ------------------------------------------------------------------

export const featuredProject = {
  badge: "Featured · Production Software",
  name: "Smart Workforce (SWF)",
  category: "Workforce Management Platform",
  role: "Software Engineer · Khired Networks",
  overview:
    "Smart Workforce is a production workforce-management platform that helps organizations manage employee attendance, shifts, leave management, and workforce operations. I've contributed to the product across its mobile app, web frontend, and Laravel backend — developing complete features across different application layers, integrating mobile and web clients with backend APIs, implementing business logic, and maintaining application functionality in production.",
  problem:
    "Field-workforce teams need attendance they can trust: shifts must start at real job sites, employee identities have to be verified at sign-in, and leave requests must stay consistent across mobile and web clients.",
  layers: [
    {
      title: "Mobile",
      points: [
        "React Native development and major version upgrades (0.74 → 0.86, New Architecture).",
        "Facial scanning with liveness anti-spoofing via VisionCamera.",
        "Geofenced shift sign-in/sign-out with mock-location detection.",
        "QR-based sign-in, push notifications (FCM + Notifee), and native iOS work in Swift.",
      ],
    },
    {
      title: "Frontend",
      points: [
        "React feature development with reusable components.",
        "Leave-management functionality across web and mobile.",
        "State management, API integration, and production issue resolution.",
      ],
    },
    {
      title: "Backend",
      points: [
        "Laravel API development and maintenance.",
        "Business logic, request validation, and database-backed workflows.",
      ],
    },
    {
      title: "Database",
      points: [
        "PostgreSQL — relational data handling for cross-platform features.",
        "Application data persistence behind mobile and web clients.",
      ],
    },
  ],
  stack: [
    "React Native",
    "React.js",
    "TypeScript",
    "JavaScript",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "Redux",
    "Firebase",
    "VisionCamera",
    "Swift",
  ],
  // Illustrative layer diagram shown in place of screenshots (none available).
  diagram: [
    { label: "React Native", detail: "iOS & Android app" },
    { label: "React", detail: "Web frontend" },
    { label: "Laravel", detail: "REST API & business logic" },
    { label: "PostgreSQL", detail: "Relational data" },
  ],
};

export const sideProjects = [
  {
    name: "Noteo",
    badge: "Personal Product",
    category: "Offline-First Notes Application",
    description:
      "An offline-first note-taking application designed around responsive user interactions, local persistence, and synchronization. Noteo explores modern mobile application architecture and reliable data management when network connectivity is unavailable.",
    implemented: [
      "React Native application built with Expo (SDK 54).",
      "TypeScript-based application architecture.",
      "Redux Toolkit with Redux Saga for state and async flows.",
      "Local persistence with Redux Persist + AsyncStorage.",
      "Optimistic UI updates for a responsive editing experience.",
    ],
    inProgress: [
      "Local-to-server synchronization architecture.",
      "NestJS backend.",
      "RevenueCat subscription integration.",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "Redux Persist",
      "AsyncStorage",
      "NestJS",
      "RevenueCat",
    ],
    github: "https://github.com/shifaurrehman/Noteo",
  },
];

// ----- Contact ---------------------------------------------------------------------

export const emailjsConfig = {
  serviceId: "service_5jypf7h",
  templateId: "template_6xfaqjv",
  publicKey: "Wsoy-DN0p-JRoG5pP",
};
