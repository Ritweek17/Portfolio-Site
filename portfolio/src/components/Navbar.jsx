
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "tech", label: "Tech Stack" },
  { id: "projects", label: "Projects" },
  { id: "coding", label: "Coding" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll listener for sticky transition styling AND auto-hide logic
  useEffect(() => {
    const handleScrollListener = () => {
      const currentScrollY = window.scrollY;

      // Scroll state styling
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Auto-hide navigation logic (if mobile dropdown is open, lock navbar visible)
      if (isOpen) {
        setIsVisible(true);
      } else {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false);
        } else if (currentScrollY < lastScrollY) {
          setIsVisible(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScrollListener);
    return () => window.removeEventListener("scroll", handleScrollListener);
  }, [lastScrollY, isOpen]);

  // Desktop mouse listener: show navbar when pointer is near the top (first 80px)
  useEffect(() => {
    const handleMouseMove = (event) => {
      if (event.clientY < 80) {
        setIsVisible(true);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // IntersectionObserver scroll spy active section monitoring
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // Focus on viewport center
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 }
      }}
      animate={isVisible ? "visible" : "hidden"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`
        fixed
        top-0
        left-0
        w-full
        z-[999]
        flex
        items-center
        justify-between
        px-6
        md:px-10
        transition-all
        duration-300
        ${isScrolled 
          ? "py-4 bg-[#08121C]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]" 
          : "py-6 bg-[#08121C]/30 backdrop-blur-md border-b border-white/5 shadow-none"
        }
      `}
    >
      {/* Logo */}
      <motion.a
        href="#home"
        onClick={() => setIsOpen(false)}
        className="
          text-2xl
          md:text-3xl
          font-extrabold
          tracking-widest
          cursor-pointer
          text-white
          transition-all
          duration-300
        "
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        RITWEEK
        <span className="text-orange-500">.</span>
      </motion.a>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex gap-10">
        {navItems.map((item) => (
          <li key={item.id}>
            <motion.a
              href={`#${item.id}`}
              className={`
                group
                relative
                py-1
                text-sm
                font-semibold
                transition-colors
                duration-300
                inline-block
                ${activeSection === item.id 
                  ? "text-orange-500" 
                  : "text-gray-400 hover:text-orange-500"
                }
              `}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              
              {/* Sliding underline */}
              <span
                className={`
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  bg-orange-500
                  transition-all
                  duration-300
                  ${activeSection === item.id
                    ? "w-full shadow-[0_0_8px_#f97316]"
                    : "w-0 group-hover:w-full group-hover:shadow-[0_0_4px_#f97316]"
                  }
                `}
              />
            </motion.a>
          </li>
        ))}
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Resume Button Desktop */}
        <motion.a
          href="/resume.pdf"
          download
          className="
            hidden md:block
            border
            border-orange-500
            px-5
            py-2
            rounded-xl
            text-orange-500
            font-medium
            hover:bg-orange-500
            hover:text-white
            transition-all
            duration-300
            shadow-md
            hover:shadow-orange-500/30
          "
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Resume
        </motion.a>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="
              absolute
              top-full
              left-0
              w-full
              bg-[#08121C]/95
              backdrop-blur-xl
              border-b
              border-white/10
              flex
              flex-col
              items-center
              gap-8
              py-8
              md:hidden
            "
          >
            {navItems.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className={`
                  text-lg
                  font-semibold
                  transition-all
                  duration-300
                  relative
                  ${activeSection === item.id 
                    ? "text-orange-500 scale-105" 
                    : "text-gray-400 hover:text-orange-500"
                  }
                `}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-orange-500 rounded-full shadow-[0_0_6px_#f97316]" />
                )}
              </motion.a>
            ))}

            <motion.a
              href="/resume.pdf"
              download
              className="
                border
                border-orange-500
                px-5
                py-2
                rounded-xl
                text-orange-500
                font-medium
                hover:bg-orange-500
                hover:text-white
                transition-all
                duration-300
              "
              onClick={() => setIsOpen(false)}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;

