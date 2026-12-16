import clearfilingImg from "../assets/optimized/clearfiling_mockup.jpg";
import meowmazeImg from "../assets/optimized/meowmaze_mockup.jpg";
import amazonImg from "../assets/optimized/amazon_mockup.jpg";

/**
 * Data-driven project registry.
 * Adding a new project (e.g. a future game build) automatically populates:
 * - Projects showcase & Case Study drawer
 * - Hero Projects radial menu (via `shortTitle` and `radialTone`)
 * - Experience Engineering Workshop (when `workshop` metadata is provided)
 */
export const projectsData = [
  {
    id: "clearfiling",
    title: "ClearFiling – Business Compliance Platform",
    shortTitle: "ClearFiling",
    category: "Real Client Project",
    radialTone: "blue",
    accentColor: "#2563EB",
    isClientWork: true,
    featured: true,
    image: clearfilingImg,
    imageWidth: 1024,
    imageHeight: 512,
    imageAlt: "ClearFiling business compliance platform interface preview",
    description:
      "A production-ready business compliance platform developed for a professional services company. The website provides a modern, responsive interface where users can explore business registration, taxation, compliance, and documentation services.",
    features: [
      "Real-world client project",
      "Modern responsive UI",
      "Service category system",
      "Search and navigation experience",
      "Contact form integration",
      "SEO friendly structure",
      "Reusable React component architecture",
      "Production deployment",
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "JavaScript", "Email Integration", "Vercel"],
    demo: "https://www.clearfiling.co.in/",
    github: "https://github.com/Ritweek17/ClearFiling",
    workshop: {
      categoryLabel: "Internship · Client Delivery",
      subtitle: "Business Registration & Corporate Compliance Web Platform",
      whatBuilt:
        "Responsive service discovery views, multi-category legal/taxation service navigation, filtering interfaces, and contact consultation flows.",
      whyBuilt:
        "Built for Clear Filing & Compliance LLP to give founders and MSMEs a transparent, structured online interface across incorporation, GST, trademark, and IP workflows.",
      challenge:
        "Keeping complex regulatory documentation and 9 distinct advisory categories intuitive across desktop and mobile viewports while maintaining clean SEO structure.",
      learned:
        "Production client iteration, scalable component boundaries, and deploying fast React + Vite + Tailwind bundles.",
      techStack: [
        { iconKey: "react", label: "React" },
        { iconKey: "vite", label: "Vite" },
        { iconKey: "tailwind", label: "Tailwind CSS" },
        { iconKey: "javascript", label: "JavaScript" },
        { iconKey: "restapi", label: "REST APIs" },
      ],
    },
  },
  {
    id: "meowmaze",
    title: "MeowMaze – Logic Puzzle Game",
    shortTitle: "MeowMaze",
    category: "Game Development Project",
    radialTone: "coral",
    accentColor: "#7C5CFF",
    isClientWork: false,
    featured: true,
    image: meowmazeImg,
    imageWidth: 1024,
    imageHeight: 574,
    imageAlt: "MeowMaze React logic puzzle game interface preview",
    description:
      "A React-based interactive puzzle game focused on logical thinking, dynamic puzzle generation, scalable level design, and smooth gameplay experience.",
    features: [
      "Dynamic puzzle generation system",
      "Level progression system",
      "Difficulty scaling logic",
      "Game validation engine",
      "Responsive gameplay UI",
      "Smooth animations",
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"],
    demo: "https://meowmaze-ruby.vercel.app/",
    github: "https://github.com/Ritweek17/Puzzle-game",
    workshop: {
      categoryLabel: "Game Engineering · Logic Puzzle",
      subtitle: "400-Level Daily Cat Logic Puzzle Game",
      whatBuilt:
        "Browser-based puzzle engine with multi-tier level selection (Easy 150 · Medium 150 · Hard 100), region-based tile constraints, hints, undo history, and lives system.",
      whyBuilt:
        "To explore deterministic puzzle validation, clean board interaction states, and a playful pastel game identity directly inside React.",
      challenge:
        "Designing fluid board feedback, hint/undo state synchronization, and responsive square grid scaling without layout shift across screen sizes.",
      learned:
        "Decoupling game validation rules from UI components and crafting engaging visual state cues.",
      techStack: [
        { iconKey: "react", label: "React" },
        { iconKey: "javascript", label: "JavaScript" },
        { iconKey: "tailwind", label: "Tailwind CSS" },
        { iconKey: "framer", label: "Framer Motion" },
        { iconKey: "vite", label: "Vite" },
      ],
    },
  },
  {
    id: "amazon-clone",
    title: "Amazon Clone",
    shortTitle: "Amazon Clone",
    category: "Frontend Project",
    radialTone: "bronze",
    accentColor: "#D97706",
    isClientWork: false,
    featured: false,
    image: amazonImg,
    imageWidth: 1024,
    imageHeight: 512,
    imageAlt: "Responsive e-commerce Amazon Clone frontend preview",
    description:
      "A responsive e-commerce frontend application inspired by Amazon with modern shopping features and interactive UI.",
    features: [
      "Product listing",
      "Product details",
      "Shopping cart",
      "Wishlist functionality",
      "Category filtering",
      "Multi-language support",
      "Dark mode",
      "Local Storage persistence",
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Context API", "Local Storage"],
    demo: "https://amazon-clone-f20x.onrender.com",
    github: "https://github.com/Ritweek17/AMAZON-CLONE",
    workshop: {
      categoryLabel: "Frontend Practice · E-Commerce UI",
      subtitle: "Stateful Storefront Catalog, Cart & Wishlist Interface",
      whatBuilt:
        "Responsive product listing storefront, category filters, shopping cart state, wishlist toggles, dark mode, and LocalStorage persistence.",
      whyBuilt:
        "Built as a practical frontend state-management exercise modeling real-world cart and catalog interactions without backend dependencies.",
      challenge:
        "Keeping cart totals, wishlist state, and theme preferences synchronized reliably across component trees with React Context.",
      learned:
        "Structuring predictable Context reducers, filtering UI states, and persisting client storage cleanly.",
      techStack: [
        { iconKey: "react", label: "React" },
        { iconKey: "javascript", label: "JavaScript" },
        { iconKey: "tailwind", label: "Tailwind CSS" },
        { iconKey: "vite", label: "Vite" },
      ],
    },
  },
];
