import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

// Import certificate images
import fccJsCert from "../assets/fcc_js_cert.png";
import codechef500Cert from "../assets/codechef_500_cert.png";
import hackerrankCssCert from "../assets/hackerrank_css_cert.png";
import hackerrankProblemSolvingCert from "../assets/hackerrank_problem_solving_cert.png";

const certificationsData = [
  {
    title: "Legacy JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    image: fccJsCert,
    description: "Completed JavaScript fundamentals, ES6 concepts, algorithms, and data structure based programming challenges through hands-on projects.",
    skills: ["JavaScript", "Algorithms", "Data Structures", "Problem Solving"],
    verification: "https://www.freecodecamp.org/certification/ritweek_17/javascript-algorithms-and-data-structures"
  },
  {
    title: "Problem Solving (Basic)",
    provider: "HackerRank",
    image: hackerrankProblemSolvingCert,
    description: "Certified in fundamental programming concepts, logical thinking, and algorithmic problem solving.",
    skills: ["Problem Solving", "Algorithms", "Programming Logic"],
    verification: "https://www.hackerrank.com/certificates/fc52ceab89e6"
  },
  {
    title: "CSS (Basic)",
    provider: "HackerRank",
    image: hackerrankCssCert,
    description: "Certified understanding of CSS fundamentals, styling techniques, selectors, and responsive web design concepts.",
    skills: ["CSS", "Web Styling", "Responsive Design"],
    verification: "https://www.hackerrank.com/certificates/68b35e71f6e0"
  },
  {
    title: "500 Difficulty Rating Practice Problems",
    provider: "CodeChef",
    image: codechef500Cert,
    description: "Completed competitive programming practice problems focused on improving logical thinking and coding consistency.",
    skills: ["Competitive Programming", "C++", "Problem Solving"],
    verification: "https://www.codechef.com/certificates/public/a9e6c1b"
  }
];

const CertificateCard = React.memo(({ cert }) => (
  <motion.div
    className="group bg-[#0D1B29] rounded-[40px] p-8 border border-white/5 flex flex-col justify-between"
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    whileHover={{
      scale: 1.02,
      y: -5,
      boxShadow: "0 15px 30px rgba(249, 115, 22, 0.05)",
      borderColor: "rgba(249, 115, 22, 0.2)"
    }}
  >
    <div>
      {/* Certificate Image Frame */}
      <div className="relative w-full h-[180px] sm:h-[220px] rounded-3xl overflow-hidden mb-6 border border-white/5">
        <img
          src={cert.image}
          alt={`Certificate of ${cert.title}`}
          loading="lazy"
          width={400}
          height={250}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B29] via-transparent to-transparent opacity-40" />
      </div>

      {/* Provider */}
      <p className="text-orange-500 text-xs font-semibold tracking-wider uppercase mb-1">
        {cert.provider}
      </p>

      {/* Title */}
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">
        {cert.title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        {cert.description}
      </p>

      {/* Skills Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {cert.skills.map((skill) => (
          <span
            key={skill}
            className="bg-[#08121C] border border-[#1F3A52]/50 px-3 py-1 rounded-xl text-xs font-medium text-gray-300 hover:border-orange-500/40 hover:bg-[#14283B] transition-all duration-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* Action Buttons */}
    <div className="flex gap-4 mt-4">
      <a
        href={cert.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View image of ${cert.title} Certificate`}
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
        <span>View Certificate</span>
        <FaExternalLinkAlt className="text-xs" />
      </a>

      <a
        href={cert.verification}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Verify ${cert.title} Certificate`}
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
        <span>Verify</span>
        <FaExternalLinkAlt className="text-xs" />
      </a>
    </div>
  </motion.div>
));

CertificateCard.displayName = "CertificateCard";

function Certification() {
  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-8 py-32"
    >
      <p className="text-orange-500 tracking-widest text-sm uppercase">
        CERTIFICATIONS
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-16">
        Courses & Certifications
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {certificationsData.map((cert, index) => (
          <CertificateCard key={index} cert={cert} />
        ))}
      </div>
    </section>
  );
}

export default Certification;