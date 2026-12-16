import { MotionConfig } from "framer-motion";
import { usePrefersReducedMotion } from "./hooks/useMediaQuery";
import { useLenisScroll } from "./hooks/useLenisScroll";
import { useTheme } from "./hooks/useTheme";
import SkipLink from "./components/layout/SkipLink";
import ScrollProgress from "./components/ui/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import CinematicEnvironment from "./components/three/CinematicEnvironment";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Leadership from "./components/sections/Leadership";
import CodingProfiles from "./components/sections/CodingProfiles";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollToSection } = useLenisScroll(prefersReducedMotion);
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="theme-surface-transition relative min-h-screen text-ink">
        {/* Persistent Continuous Day/Night Illustrated World */}
        <CinematicEnvironment theme={theme} />

        <SkipLink onSkip={scrollToSection} />
        <ScrollProgress />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={scrollToSection}
        />

        <main id="main-content" tabIndex={-1} className="relative z-10 scroll-mt-24 outline-none">
          <Hero theme={theme} onNavigate={scrollToSection} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Leadership />
          <CodingProfiles />
          <Certifications />
          <Contact />
        </main>

        <Footer onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  );
}

export default App;
