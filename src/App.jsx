import { useEffect, useState } from "react";
import { ArrowUp, Info } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { personalInfo } from "./data/portfolioData";

const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setShowTopBtn(scrollTop > 360);

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleResumeClick = () => {
    if (personalInfo.resumePdfUrl) {
      const link = document.createElement("a");
      link.href = personalInfo.resumePdfUrl;
      link.download = "Sri_Mallika_Ardhala_Resume.pdf";
      link.click();
    } else {
      showToast(
        "Resume PDF placeholder: place your resume PDF in public/resume.pdf and set personalInfo.resumePdfUrl in src/data/portfolioData.js."
      );
    }
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onResumeClick={handleResumeClick}
        onPlaceholderLink={showToast}
      />

      <main>
        <Hero onResumeClick={handleResumeClick} onPlaceholderLink={showToast} />
        <About />
        <Skills />
        <Projects onPlaceholderLink={showToast} />
        <Experience />
        <Education />
        <Certifications />
        <Contact onPlaceholderLink={showToast} />
      </main>

      <Footer onPlaceholderLink={showToast} />

      {showTopBtn && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Info size={17} style={{ color: "var(--accent-primary)", flexShrink: 0 }} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
