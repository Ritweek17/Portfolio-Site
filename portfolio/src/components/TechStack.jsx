import React from "react";
import { motion } from "framer-motion";

const TechCard = React.memo(({ title, skills }) => (
  <motion.div
    className="bg-[#0D1B29] rounded-[40px] p-8 border border-white/5"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    whileHover={{
      scale: 1.03,
      y: -10,
      boxShadow: "0 20px 40px rgba(249, 115, 22, 0.05)"
    }}
  >
    <h2 className="text-2xl font-bold mb-6 text-orange-500">
      {title}
    </h2>

    <div className="flex flex-wrap gap-3">
      {skills.map((skill) => (
        <div key={skill} className="bg-[#08121C] border border-[#1F3A52]/50 px-4 py-2 rounded-xl text-sm font-medium hover:border-orange-500/50 hover:bg-[#14283B] transition-all duration-300">
          {skill}
        </div>
      ))}
    </div>
  </motion.div>
));

TechCard.displayName = "TechCard";

function TechStack() {
  const categories = [
    { title: "Frontend", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Framer Motion", "GSAP"] },
    { title: "Backend", skills: ["Node.js", "Express.js", "MongoDB"] },
    { title: "Programming", skills: ["C++", "JavaScript"] },
    { title: "Tools", skills: ["Git", "GitHub", "Vercel", "Render", "VS Code"] },
    { title: "Deployment", skills: ["Vercel", "Render"] }
  ];

  return (
    <section
      id="tech"
      className="max-w-7xl mx-auto px-8 py-32"
    >
      <p className="text-orange-500 tracking-widest text-sm uppercase">
        TECHNOLOGIES
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-16">
        My Tech Stack
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <TechCard key={cat.title} title={cat.title} skills={cat.skills} />
        ))}
      </div>
    </section>
  );
}

export default TechStack;