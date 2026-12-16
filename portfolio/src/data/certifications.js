import nptelCloudCert from "../assets/optimized/nptel_cloud_computing_cert.jpg";
import futureskillsEdaCert from "../assets/optimized/futureskills_eda_cert.jpg";
import futureskillsEdaScorecard from "../assets/optimized/futureskills_eda_scorecard.jpg";
import ibmAiCredlyCert from "../assets/optimized/ibm_ai_credly_cert.jpg";
import fccJsCert from "../assets/optimized/fcc_js_cert.jpg";
import codechef500Cert from "../assets/optimized/codechef_500_cert.jpg";
import hackerrankProblemSolvingCert from "../assets/optimized/hackerrank_problem_solving_cert.jpg";

// Verified, credentialed certifications with matching visual assets or official verification links.
export const certificationsData = [
  {
    id: "nptel-cloud-computing",
    title: "Cloud Computing",
    provider: "NPTEL — IIT Kharagpur",
    recognition: { label: "Elite", tone: "accent" },
    image: nptelCloudCert,
    imageWidth: 1200,
    imageHeight: 848,
    description:
      "Completed the 12-week NPTEL Cloud Computing course (July–October 2026) with Elite recognition, achieving a 79% consolidated score and 4 recommended credits.",
    details: [
      { label: "Recognition", value: "Elite" },
      { label: "Consolidated Score", value: "79%" },
      { label: "Online Assignments", value: "25/25" },
      { label: "Proctored Exam", value: "54/75" },
      { label: "Course Duration", value: "12 weeks (Jul–Oct 2026)" },
      { label: "Recommended Credits", value: "4" },
    ],
    skills: ["Cloud Computing", "Virtualization", "Distributed Systems"],
    verification: null,
    pdfUrl: "/certificates/nptel-cloud-computing-certificate.pdf",
  },
  {
    id: "futureskills-exploratory-data-analysis",
    title: "Exploratory Data Analysis",
    provider: "FutureSkills Prime / Nasscom IT-ITeS SSC",
    recognition: { label: "Score: 90/100", tone: "accent" },
    image: futureskillsEdaCert,
    imageWidth: 1200,
    imageHeight: 848,
    secondaryImage: futureskillsEdaScorecard,
    secondaryImageWidth: 1200,
    secondaryImageHeight: 848,
    secondaryLabel: "Assessment Score (90/100)",
    description:
      "Cleared the FutureSkills Prime / Nasscom IT-ITeS SSC assessment on Exploratory Data Analysis in the Gold category with an assessment score of 90/100.",
    details: [
      { label: "Category", value: "Gold" },
      { label: "Assessment Score", value: "90/100" },
      { label: "Date of Issue", value: "2 November 2026" },
    ],
    skills: ["Exploratory Data Analysis", "Data Interpretation", "Statistics"],
    verification: null,
    pdfUrl: "/certificates/futureskills-prime-exploratory-data-analysis-certificate.pdf",
  },
  {
    id: "ibm-getting-started-ai",
    title: "Getting Started with Artificial Intelligence",
    provider: "IBM SkillsBuild",
    recognition: { label: "Credly Verified", tone: "accent" },
    image: ibmAiCredlyCert,
    imageWidth: 1200,
    imageHeight: 927,
    description:
      "Completed IBM SkillsBuild's Getting Started with Artificial Intelligence credential covering core AI concepts, workflows, and responsible deployment.",
    details: [
      { label: "Issued On", value: "09 Dec 2026" },
      { label: "Credential ID", value: "PLAN-E624C2604060" },
    ],
    skills: ["Artificial Intelligence", "Applied ML Concepts"],
    verification: "https://www.credly.com/badges/dbfa78b5-8db1-450c-86b9-b16e5ed7ae09",
    pdfUrl: "/certificates/ibm-getting-started-ai-credly.pdf",
  },
  {
    id: "fcc-js-algorithms",
    title: "Legacy JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    image: fccJsCert,
    imageWidth: 1024,
    imageHeight: 691,
    description:
      "Completed JavaScript fundamentals, ES6 concepts, algorithms, and data structure programming challenges through hands-on projects.",
    skills: ["JavaScript", "Algorithms", "Data Structures"],
    verification:
      "https://www.freecodecamp.org/certification/ritweek_17/javascript-algorithms-and-data-structures",
  },
  {
    id: "hackerrank-problem-solving",
    title: "Problem Solving (Basic)",
    provider: "HackerRank",
    image: hackerrankProblemSolvingCert,
    imageWidth: 736,
    imageHeight: 529,
    description:
      "Certified in fundamental programming concepts, logical thinking, and algorithmic problem solving.",
    skills: ["Problem Solving", "Algorithms", "Programming Logic"],
    verification: "https://www.hackerrank.com/certificates/fc52ceab89e6",
  },
  {
    id: "codechef-500-difficulty",
    title: "500 Difficulty Rating Practice Problems",
    provider: "CodeChef",
    image: codechef500Cert,
    imageWidth: 1024,
    imageHeight: 704,
    description:
      "Completed structured competitive programming practice problems focused on consistency and problem-solving speed.",
    skills: ["Competitive Programming", "C++", "Problem Solving"],
    verification: "https://www.codechef.com/certificates/public/a9e6c1b",
  },
];
