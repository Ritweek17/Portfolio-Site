import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode, FaTerminal, FaBrain } from "react-icons/fa";
import { SiLeetcode, SiCodechef, SiCodeforces, SiHackerrank, SiGeeksforgeeks } from "react-icons/si";

const profilesData = [
  {
    name: "GitHub",
    label: "Projects & Contributions",
    link: "https://github.com/Ritweek17",
    icon: FaGithub,
    color: "group-hover:text-white"
  },
  {
    name: "LeetCode",
    label: "DSA Practice",
    link: "https://leetcode.com/u/Ritweek_Dubey/",
    icon: SiLeetcode,
    color: "group-hover:text-[#FFA116]"
  },
  {
    name: "CodeChef",
    label: "Competitive Programming",
    link: "https://www.codechef.com/users/ritweek_17",
    icon: SiCodechef,
    color: "group-hover:text-[#785F33]"
  },
  {
    name: "Codeforces",
    label: "Competitive Programming",
    link: "https://codeforces.com/profile/ritweekdubey2006",
    icon: SiCodeforces,
    color: "group-hover:text-[#318DFF]"
  },
  {
    name: "HackerRank",
    label: "Skill Certifications",
    link: "https://www.hackerrank.com/profile/ritweekdubey2006",
    icon: SiHackerrank,
    color: "group-hover:text-[#2EC866]"
  },
  {
    name: "GeeksforGeeks",
    label: "DSA Practice",
    link: "https://www.geeksforgeeks.org/user/ritweek17",
    icon: SiGeeksforgeeks,
    color: "group-hover:text-[#2F8D46]"
  },
  {
    name: "Codolio",
    label: "All Coding Profiles",
    link: "https://lnkd.in/gfWqr8HD",
    icon: FaCode,
    color: "group-hover:text-orange-500"
  },
  {
    name: "AtCoder",
    label: "Competitive Programming",
    link: "https://atcoder.jp/users/ritweek_17",
    icon: FaTerminal,
    color: "group-hover:text-gray-300"
  },
  {
    name: "InterviewBit",
    label: "DSA Practice",
    link: "https://www.interviewbit.com/profile/ritweek-dubey",
    icon: FaBrain,
    color: "group-hover:text-[#00A4E4]"
  }
];

const ProfileCard = React.memo(({ profile, index }) => {
  const IconComponent = profile.icon;
  return (
    <motion.a
      href={profile.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit my ${profile.name} Profile`}
      className="group bg-[#0D1B29] rounded-[30px] p-6 border border-white/5 flex flex-col justify-between relative overflow-hidden transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{
        scale: 1.04,
        y: -5,
        boxShadow: "0 15px 30px rgba(249, 115, 22, 0.06)",
        borderColor: "rgba(249, 115, 22, 0.2)"
      }}
    >
      <div className="flex justify-between items-start">
        <div className={`text-4xl text-gray-500 transition-colors duration-300 ${profile.color}`}>
          <IconComponent />
        </div>
        
        <FaExternalLinkAlt className="text-gray-500 group-hover:text-orange-500 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300">
          {profile.name}
        </h2>
        
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          {profile.label}
        </p>
      </div>
    </motion.a>
  );
});

ProfileCard.displayName = "ProfileCard";

function CodingProfiles() {
  return (
    <section
      id="coding"
      className="max-w-7xl mx-auto px-6 md:px-8 py-24"
    >
      <p className="text-orange-500 tracking-widest text-sm uppercase">
        PROBLEM SOLVING
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-4">
        Coding Profiles
      </h1>
      
      <p className="text-gray-400 mt-4 mb-16 text-lg max-w-2xl">
        Platforms where I practice problem solving and improve my development skills.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {profilesData.map((profile, index) => (
          <ProfileCard key={profile.name} profile={profile} index={index} />
        ))}
      </div>
    </section>
  );
}

export default CodingProfiles;
