export const profileData = {
  brandWordmark: "RITWEEK",
  fullName: "Ritweek Dubey",
  firstName: "Ritweek",
  role: "Full Stack Developer",
  tagline:
    "B.Tech Computer Science Engineering student at ABES Engineering College building modern full-stack web applications.",
  heroIntro:
    "B.Tech Computer Science Engineering student at ABES Engineering College focused on React.js, Node.js, backend development, and the MERN stack.",
  aboutHeadline: "Who's Ritweek?",
  aboutParagraphs: [
    "I am Ritweek Dubey, a B.Tech Computer Science Engineering student at ABES Engineering College focused on Full Stack Development with React.js, Node.js, Express.js, and MongoDB.",
    "I started with frontend web development and expanded into component-driven React interfaces, backend API design, and the MERN stack—building production client work alongside independent full-stack projects.",
    "Alongside project-based development and client-facing delivery, I maintain continuous Data Structures & Algorithms and competitive programming practice across 900+ solved problems.",
  ],
  educationSummary: {
    institution: "ABES Engineering College",
    branch: "B.Tech — Computer Science Engineering",
  },
  location: "Ghaziabad, India",
  availability: {
    label: "Available for opportunities",
    statusText: "Building & Learning",
    isAvailable: true,
  },
  stats: [
    { id: "projects-count", value: "10+", label: "Projects Built" },
    { id: "dsa-count", value: "900+", label: "Coding Problems" },
    { id: "tech-count", value: "15+", label: "Technologies" },
  ],
  codingAchievements: {
    total: "900+",
    summary:
      "Consistent Data Structures & Algorithms practice and regular competitive programming contest participation.",
    breakdown: [
      { id: "codechef", platform: "CodeChef", count: "700+", note: "Competitive programming & contests" },
      { id: "leetcode", platform: "LeetCode", count: "150+", note: "DSA & interview patterns" },
      { id: "other", platform: "Other Platforms", count: "50+", note: "Codeforces, GFG, AtCoder, HackerRank" },
    ],
  },
  contact: {
    email: "ritweekdubey2006@gmail.com",
    phone: "7985444964",
    headline: "Let's Work Together",
    description:
      "I'm always open to web development collaborations, internships, and building thoughtful digital products. Feel free to reach out directly.",
    emailSubject: "Happy to Connect With You!",
    emailBody: [
      "Hello Ritweek,",
      "",
      "I came across your portfolio and would love to connect with you.",
      "",
      "I am interested in discussing a potential opportunity or collaboration.",
      "",
      "Looking forward to hearing from you.",
      "",
      "Best regards,",
      "",
      "[Your Name]",
    ].join("\n"),
  },
  resumeUrl: "/resume.pdf",
  siteUrl: "https://portfolio-site-jube.vercel.app/",
  copyrightYear: 2026,
};

export function buildMailtoHref({
  email = profileData.contact.email,
  subject = profileData.contact.emailSubject,
  body = profileData.contact.emailBody,
} = {}) {
  const queryParts = [];
  if (subject) queryParts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) queryParts.push(`body=${encodeURIComponent(body)}`);
  return queryParts.length ? `mailto:${email}?${queryParts.join("&")}` : `mailto:${email}`;
}
