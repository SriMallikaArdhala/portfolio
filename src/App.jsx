import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useScroll } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingTechIcons from "./components/FloatingTechIcons";

const sectionIds = [
  "home",
  "skills",
  "experience",
  "projects",
  "education",
  "certifications",
  "achievements",
  "contact",
];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme-teal") || "light");
  const [activeSection, setActiveSection] = useState("home");
  const [showTopBtn, setShowTopBtn] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme-teal", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setShowTopBtn(top > 320);

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && top >= el.offsetTop - 150) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress, width: "100%" }}
        aria-hidden="true"
      />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      />

      <FloatingTechIcons />

      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            className="back-to-top-btn"
            aria-label="Scroll back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.22 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
