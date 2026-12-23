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
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme-v2") || "light");
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme-v2", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
      setScrollProgress(pct);
      setShowTopBtn(top > 380);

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

  useEffect(() => {
    const staggerGroups = document.querySelectorAll(
      ".skills-grid, .projects-grid, .cert-grid, .about-stats"
    );
    staggerGroups.forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        child.classList.add("reveal");
        child.style.transitionDelay = `${idx * 75}ms`;
      });
    });

    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 4200);
    return () => clearTimeout(t);
  }, [notice]);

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
      />

      <main>
        <Hero onNotice={setNotice} />

        <section className="terminal-strip" aria-label="Developer focus terminal">
          <div className="container">
            <div className="terminal-window">
              <div className="term-line">
                <span className="term-prompt">&gt;</span>
                <span>Building ideas into applications...</span>
              </div>
              <div className="term-line">
                <span className="term-prompt" style={{ color: "var(--secondary)" }}>&gt;</span>
                <span>Learning Java &amp; Spring Boot...</span>
              </div>
              <div className="term-line">
                <span className="term-prompt" style={{ color: "var(--success)" }}>&gt;</span>
                <span>Exploring cloud technologies...</span>
              </div>
            </div>
          </div>
        </section>

        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Projects onNotice={setNotice} />
        <div className="section-divider" aria-hidden="true" />
        <Experience />
        <Education />
        <Certifications />
        <Contact onNotice={setNotice} />
      </main>

      <Footer />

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

      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <Info size={17} style={{ color: "var(--primary)", flexShrink: 0 }} />
          <span>{notice}</span>
        </div>
      )}
    </>
  );
}
