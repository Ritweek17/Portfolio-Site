// Verified experience, practical project engineering, and leadership contributions
// grounded in Profile.pdf and existing repository records.
export const experienceData = [
  {
    id: "clearfiling-internship",
    role: "Web Development Intern",
    organization: "Clear Filing & Compliance LLP",
    period: "July 2026 – September 2026 (3 months)",
    location: "New Delhi, Delhi, India",
    type: "Project-based internship",
    isInternship: true,
    summary:
      "Contributed to the development of a client-facing web platform for a corporate compliance and business services firm.",
    highlights: [
      "Built responsive React.js, Vite, and Tailwind CSS interfaces and reusable design-system components across 9 compliance service categories.",
      "Implemented service discovery, navigation, search/filtering, and consultation contact flows.",
      "Integrated frontend views with backend services and REST APIs while preserving responsive cross-device layouts.",
      "Configured semantic HTML, Open Graph metadata, and keyboard accessibility.",
      "Collaborated via Git-based review cycles and shipped production builds to Vercel.",
    ],
    link: "https://www.clearfiling.co.in/",
  },
  {
    id: "independent-projects",
    role: "Full Stack & Frontend Project Developer",
    organization: "Independent Builds",
    period: "Ongoing",
    location: "Ghaziabad, India",
    type: "Project Experience",
    isInternship: false,
    summary:
      "Built and deployed interactive web applications including MeowMaze (dynamic puzzle engine), an e-commerce Amazon Clone, and this personal portfolio.",
    highlights: [
      "Engineered dynamic state validation, level progression logic, Context API state management, and responsive UI architectures.",
      "Built backend practice APIs and data models with Node.js, Express.js, MongoDB, and Mongoose.",
    ],
    link: "https://github.com/Ritweek17",
  },
  {
    id: "academic-dsa",
    role: "B.Tech Computer Science Student",
    organization: "ABES Engineering College",
    period: "September 2025 – December 2029",
    location: "Ghaziabad, India",
    type: "Academic Development",
    isInternship: false,
    summary:
      "Pursuing Computer Science Engineering while solving 900+ coding problems across CodeChef (700+), LeetCode (150+), and other platforms (50+).",
    highlights: [
      "Regular competitive programming contest participation and algorithmic problem solving in C++ and JavaScript.",
      "Applied core CS fundamentals to full-stack web architecture, performance, and SEO.",
    ],
    link: null,
  },
];

export const openSourceContributionsData = [
  {
    id: "karavan-pr-1677",
    project: "apache/camel-karavan",
    prNumber: 1677,
    title: "fix(vscode): require workspace before creating integration",
    status: "Open PR",
    branch: "fix/vscode-create-integration-requires-folder",
    commit: "374ba7e",
    scope: "+117 / -5 across 2 files",
    summary:
      "Added explicit VS Code workspace/folder resolution checks and regression tests before launching Create Integration without an open folder.",
    url: "https://github.com/apache/camel-karavan/pull/1677",
  },
  {
    id: "wordtide-pr-118",
    project: "Jatinprajapati7869/wordtide",
    prNumber: 118,
    title: "feat: mark learning words known from settings",
    status: "Open PR",
    branch: "feat/108-mark-learning-word-known",
    commit: "338ba31",
    scope: "+49 / -8 across 6 files",
    summary:
      "Implemented an accessible “I know it” action on learning items in extension settings with automated tests and changelog update (Closes #108).",
    url: "https://github.com/Jatinprajapati7869/wordtide/pull/118",
  },
  {
    id: "hatchlight-pr-181",
    project: "hatchlight/hatchlight",
    prNumber: 181,
    title: "test(web): cover format helpers",
    status: "Open PR",
    branch: "test/web-formatters",
    commit: "f93f017",
    scope: "+47 lines across 1 test file",
    summary:
      "Added unit tests covering edge cases in duration, USD precision, and remaining-time formatting helpers.",
    url: "https://github.com/hatchlight/hatchlight/pull/181",
  },
];

export const leadershipData = [
  {
    id: "aces-joint-secretary",
    role: "Joint Secretary",
    organization: "ACES Club, ABES Engineering College",
    category: "Leadership",
    description:
      "Serving as Joint Secretary for the Association of Computer Engineering Students (ACES) club.",
  },
  {
    id: "aces-marketing",
    role: "Marketing Team Contributor",
    organization: "ACES Club, ABES Engineering College",
    category: "Community & Outreach",
    description:
      "Contributed to ACES Marketing Team initiatives, event outreach, and student community engagement.",
  },
  {
    id: "stambh-gender-champion",
    role: "Gender Champion",
    organization: "Stambh: Pillar of Equality",
    category: "Community Contribution",
    description:
      "Represented student equality and inclusive campus advocacy initiatives as a Gender Champion.",
  },
];

// Reverse-chronological Field Notes (06 -> 01: latest chapter down to foundational roots in Deoria, Uttar Pradesh)
// grounded strictly in resume.pdf + verified repo data.
export const journeyTimelineData = [
  {
    id: "journey-leadership",
    chapter: "Chapter 06",
    indexLabel: "06",
    period: "Ongoing",
    location: "Campus & Direction",
    title: "Campus Leadership & Art-Directed Craft",
    institution: "ACES Joint Secretary · Stambh Gender Champion",
    reflection:
      "Leading community and marketing initiatives with ACES at ABES Engineering College, advocating inclusive equality with Stambh, and refining scalable, carefully designed web software.",
    highlights: ["ACES Joint Secretary", "Stambh Champion", "Full-Stack Direction"],
    tone: "dustyBlue",
  },
  {
    id: "journey-meowmaze",
    chapter: "Chapter 05",
    indexLabel: "05",
    period: "Game Logic Craft",
    location: "Interactive Engine",
    title: "400-Level Logic Engine: MeowMaze",
    institution: "React & Vite Puzzle Engine Architecture",
    reflection:
      "Designed deterministic puzzle generation, region-constraint move validation, tiered difficulty scaling (Easy 150 · Medium 150 · Hard 100), and smooth Framer Motion feedback.",
    highlights: ["400 Stages", "Puzzle Validation", "Framer Motion"],
    tone: "sage",
    featured: true,
    specimenKey: "meowmaze",
  },
  {
    id: "journey-clearfiling",
    chapter: "Chapter 04",
    indexLabel: "04",
    period: "Jul 2026 – Sep 2026",
    location: "New Delhi, India",
    title: "First Client Production Chapter: ClearFiling",
    institution: "Clear Filing & Compliance LLP · Web Development Intern",
    reflection:
      "Shipped production React, Vite, and Tailwind CSS interfaces for a live corporate compliance platform—structuring service pages, filtering, REST API integrations, SEO metadata, and Vercel deployment.",
    highlights: ["Client Delivery", "ClearFiling Production", "SEO & REST APIs"],
    tone: "dustyBlue",
    featured: true,
    specimenKey: "clearfiling",
  },
  {
    id: "journey-fullstack",
    chapter: "Chapter 03",
    indexLabel: "03",
    period: "Web & MERN Practice",
    location: "Independent Builds",
    title: "Component Interfaces to Full-Stack Systems",
    institution: "Frontend Craft · React, Tailwind & Backend APIs",
    reflection:
      "Grew from HTML5 & CSS3 layouts into reusable React.js interfaces, Context API state management (Amazon Clone), motion choreography, and Node.js / Express.js / MongoDB APIs.",
    highlights: ["React & Tailwind", "Context API", "Node & MongoDB"],
    tone: "sage",
  },
  {
    id: "journey-abes",
    chapter: "Chapter 02",
    indexLabel: "02",
    period: "Sep 2025 – Present",
    location: "Ghaziabad, India",
    title: "Engineering Depth & 900+ DSA Problems",
    institution: "ABES Engineering College · B.Tech CSE (SGPA 9.48/10)",
    reflection:
      "Entered B.Tech Computer Science Engineering and cultivated daily algorithmic rigor across 900+ solved coding problems on CodeChef (700+), LeetCode (150+), and competitive platforms.",
    highlights: ["SGPA 9.48/10", "CodeChef 700+", "LeetCode 150+"],
    tone: "dustyBlue",
  },
  {
    id: "journey-school",
    chapter: "Chapter 01",
    indexLabel: "01",
    period: "Apr 2021 – Mar 2024",
    location: "Deoria, Uttar Pradesh",
    title: "Foundations in Science, Maths & First Code",
    institution: "Deoria Senior Secondary School · Class X & XII",
    reflection:
      "Built analytical problem-solving habits in Deoria, Uttar Pradesh through Science, Mathematics, and Computer Science coursework—translating logic exercises into my earliest programs.",
    highlights: ["Class X & XII", "Mathematics", "Early Computer Science"],
    tone: "sage",
  },
];
