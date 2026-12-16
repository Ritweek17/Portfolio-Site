export const skillLevelMeta = {
  built: { label: "Built & Implemented", dotClass: "bg-emerald-400" },
  used: { label: "Used in Projects", dotClass: "bg-sky-400" },
  learning: { label: "Currently Learning", dotClass: "bg-[#7D9AB6]" },
};

// Verified skills inventory grounded strictly in portfolio codebases, public GitHub repos, and resume.pdf
export const skillCategories = [
  {
    id: "frontend",
    eyebrow: "A · User Interface Engineering",
    title: "Frontend Development",
    skills: [
      { name: "React.js", iconKey: "react", level: "built" },
      { name: "JavaScript", iconKey: "javascript", level: "built" },
      { name: "HTML5", iconKey: "html5", level: "built" },
      { name: "CSS3", iconKey: "css3", level: "built" },
      { name: "Tailwind CSS", iconKey: "tailwind", level: "built" },
      { name: "Vite", iconKey: "vite", level: "used" },
      { name: "Bootstrap", iconKey: "bootstrap", level: "used" },
      { name: "Responsive Design", iconKey: "responsive", level: "built" },
    ],
  },
  {
    id: "backend",
    eyebrow: "B · Server & Data Practice",
    title: "Backend Development",
    skills: [
      { name: "Node.js", iconKey: "nodejs", level: "learning" },
      { name: "Express.js", iconKey: "express", level: "learning" },
      { name: "REST APIs", iconKey: "restapi", level: "used" },
      { name: "MongoDB", iconKey: "mongodb", level: "learning" },
      { name: "Mongoose", iconKey: "mongoose", level: "learning" },
    ],
  },
  {
    id: "programming",
    eyebrow: "D · Core CS & Algorithms",
    title: "Programming & Computer Science",
    skills: [
      { name: "C++", iconKey: "cplusplus", level: "built" },
      { name: "JavaScript", iconKey: "javascript", level: "built" },
      { name: "Data Structures & Algorithms", iconKey: "dsa", level: "built" },
      { name: "Algorithm Design", iconKey: "algorithms", level: "built" },
    ],
  },
  {
    id: "creative",
    eyebrow: "E · Motion & Architecture",
    title: "UI/UX & Creative Development",
    skills: [
      { name: "Framer Motion", iconKey: "framer", level: "used" },
      { name: "GSAP", iconKey: "gsap", level: "used" },
      { name: "Lenis Smooth Scroll", iconKey: "lenis", level: "used" },
      { name: "Component Systems", iconKey: "architecture", level: "built" },
      { name: "SEO & Performance", iconKey: "seo", level: "used" },
    ],
  },
  {
    id: "tools",
    eyebrow: "F · Developer Environment",
    title: "Tools & Engineering Workflow",
    skills: [
      { name: "Git", iconKey: "git", level: "built" },
      { name: "GitHub", iconKey: "github", level: "built" },
      { name: "VS Code", iconKey: "vscode", level: "built" },
      { name: "Postman", iconKey: "postman", level: "used" },
      { name: "Vercel", iconKey: "vercel", level: "used" },
      { name: "Render", iconKey: "render", level: "used" },
    ],
  },
];

export const marqueeSkills = [
  "React.js",
  "JavaScript",
  "C++",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "Vite",
  "Framer Motion",
  "GSAP",
  "REST APIs",
];
