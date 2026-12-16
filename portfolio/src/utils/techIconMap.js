import {
  SiReact,
  SiVite,
  SiTailwindcss,
  SiJavascript,
  SiCplusplus,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
  SiPostman,
  SiFramer,
  SiGreensock,
  SiBootstrap,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Webhook,
  LayoutGrid,
  Cpu,
  Puzzle,
  GitBranch,
  Layers,
  Sparkles,
  SearchCheck,
  Gauge,
  Grid2X2,
  MousePointerClick,
  RefreshCw,
} from "lucide-react";

/**
 * Official brand & verified engineering symbols keyed by technology iconKey.
 * Uses react-icons Simple Icons & VS Code icon where available with authentic brand accents.
 */
export const TECH_ICON_REGISTRY = {
  html5: { icon: SiHtml5, color: "#E34F26" },
  css3: { icon: SiCss, color: "#1572B6" },
  javascript: { icon: SiJavascript, color: "#EAB308" },
  react: { icon: SiReact, color: "#38BDF8" },
  vite: { icon: SiVite, color: "#646CFF" },
  tailwind: { icon: SiTailwindcss, color: "#06B6D4" },
  framer: { icon: SiFramer, color: "#3B82F6" },
  gsap: { icon: SiGreensock, color: "#4ADE80" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  lenis: { icon: Sparkles, color: "#7D9AB6" },
  responsive: { icon: LayoutGrid, color: "#6D9A99" },
  architecture: { icon: Layers, color: "#7D9AB6" },
  nodejs: { icon: SiNodedotjs, color: "#5FA04E" },
  express: { icon: SiExpress, color: "currentColor" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  mongoose: { icon: SiMongoose, color: "#DC2626" },
  restapi: { icon: Webhook, color: "#38BDF8" },
  cplusplus: { icon: SiCplusplus, color: "#00599C" },
  dsa: { icon: Cpu, color: "#7D9AB6" },
  algorithms: { icon: GitBranch, color: "#89978B" },
  git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub, color: "currentColor" },
  vscode: { icon: VscVscode, color: "#007ACC" },
  postman: { icon: SiPostman, color: "#FF6C37" },
  vercel: { icon: SiVercel, color: "currentColor" },
  render: { icon: SiRender, color: "#46E3B7" },
  puzzlegen: { icon: Puzzle, color: "#D77B65" },
  gridboard: { icon: Grid2X2, color: "#6D9A99" },
  validation: { icon: SearchCheck, color: "#89978B" },
  interaction: { icon: MousePointerClick, color: "#7D9AB6" },
  progression: { icon: RefreshCw, color: "#A78BFA" },
  seo: { icon: Gauge, color: "#6D9A99" },
};

export function getTechIconEntry(iconKey) {
  return TECH_ICON_REGISTRY[iconKey] || { icon: Layers, color: "currentColor" };
}
