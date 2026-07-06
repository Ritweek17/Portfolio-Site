import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Import project mockup images
import clearfilingImg from "../assets/clearfiling_mockup.png";
import meowmazeImg from "../assets/meowmaze_mockup.png";
import portfolioImg from "../assets/portfolio_mockup.png";
import amazonImg from "../assets/amazon_mockup.png";

const projectsData = [
  {
    title: "ClearFiling – Business Compliance Platform",
    category: "Real Client Project",
    image: clearfilingImg,
    description: "A production-ready business compliance platform developed for a professional services company. The website provides a modern, responsive interface where users can explore business registration, taxation, compliance, and documentation services.",
    features: [
      "Real-world client project",
      "Modern responsive UI",
      "Service category system",
      "Search and navigation experience",
      "Contact form integration",
      "SEO friendly structure",
      "Reusable React component architecture",
      "Production deployment"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "JavaScript", "Email Integration", "Vercel"],
    demo: "https://www.clearfiling.co.in/",
    github: "https://github.com/Ritweek17/ClearFiling"
  },
  {
    title: "MeowMaze – Logic Puzzle Game",
    category: "Game Development Project",
    image: meowmazeImg,
    description: "A React-based interactive puzzle game focused on logical thinking, dynamic puzzle generation, scalable level design, and smooth gameplay experience.",
    features: [
      "Dynamic puzzle generation system",
      "Level progression system",
      "Difficulty scaling logic",
      "Game validation engine",
      "Responsive gameplay UI",
      "Smooth animations"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"],
    demo: "https://meowmaze-ruby.vercel.app/",
    github: "https://github.com/Ritweek17/Puzzle-game"
  },
  {
    title: "Personal Developer Portfolio",
    category: "Portfolio Website",
    image: portfolioImg,
    description: "A modern personal developer portfolio showcasing projects, skills, experience, and professional information with smooth animations and responsive design.",
    features: [
      "Fully responsive design",
      "GSAP animations",
      "Smooth scrolling",
      "Custom mouse effects",
      "Scroll progress indicator",
      "Interactive UI components",
      "Resume download",
      "Production deployment"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "GSAP", "Framer Motion", "Lenis"],
    demo: "https://portfolio-site-jube.vercel.app/",
    github: "https://github.com/Ritweek17/Portfolio-Site"
  },
  {
    title: "Amazon Clone",
    category: "Frontend Project",
    image: amazonImg,
    description: "A responsive e-commerce frontend application inspired by Amazon with modern shopping features and interactive UI.",
    features: [
      "Product listing",
      "Product details",
      "Shopping cart",
      "Wishlist functionality",
      "Category filtering",
      "Multi-language support",
      "Dark mode",
      "Local Storage persistence"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Context API", "Local Storage"],
    demo: "https://amazon-clone-f20x.onrender.com",
    github: "https://github.com/Ritweek17/AMAZON-CLONE"
  }
];

const ProjectCard = React.memo(({ project }) => (
  <motion.div
    className="group bg-[#0D1B29] rounded-[40px] p-8 border border-white/5 flex flex-col justify-between"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    whileHover={{
      scale: 1.02,
      y: -10,
      boxShadow: "0 20px 40px rgba(249, 115, 22, 0.08)",
      borderColor: "rgba(249, 115, 22, 0.2)"
    }}
  >
    <div>
      {/* Image Container with Zoom Effect */}
      <div className="relative w-full h-[200px] sm:h-[240px] rounded-3xl overflow-hidden mb-6">
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          width={500}
          height={300}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B29] via-transparent to-transparent opacity-60" />
      </div>

      {/* Category */}
      <p className="text-orange-500 text-xs font-semibold tracking-wider uppercase mb-2">
        {project.category}
      </p>

      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300">
        {project.title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Features List */}
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
        Key Features
      </h3>
      <ul className="space-y-2 mb-6 text-sm text-gray-400">
        {project.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="text-orange-500 mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Tech Stack Badges */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((skill) => (
          <div
            key={skill}
            className="bg-[#08121C] border border-[#1F3A52]/50 px-3.5 py-1.5 rounded-xl text-xs font-medium text-gray-300 hover:border-orange-500/40 hover:bg-[#14283B] transition-all duration-300"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>

    {/* Action Buttons */}
    <div className="flex gap-4">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Live Demo of ${project.title}`}
        className="
          flex-1
          flex
          items-center
          justify-center
          gap-2
          bg-orange-500
          text-white
          font-semibold
          py-3.5
          px-4
          rounded-2xl
          hover:bg-orange-600
          active:scale-95
          transition-all
          duration-300
          shadow-md
          hover:shadow-orange-500/20
        "
      >
        <span>Live Demo</span>
        <FaExternalLinkAlt className="text-xs" />
      </a>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`GitHub Repository for ${project.title}`}
        className="
          flex-1
          flex
          items-center
          justify-center
          gap-2
          border
          border-[#1F3A52]
          text-gray-300
          font-semibold
          py-3.5
          px-4
          rounded-2xl
          hover:border-orange-500
          hover:bg-[#14283B]
          hover:text-white
          active:scale-95
          transition-all
          duration-300
        "
      >
        <FaGithub className="text-lg" />
        <span>GitHub</span>
      </a>
    </div>
  </motion.div>
));

ProjectCard.displayName = "ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 md:px-8 py-24"
    >
      <p className="text-orange-500 tracking-widest text-sm uppercase">
        FEATURED PROJECTS
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-16">
        Things I've Built
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;