import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];

const nameWords = [
  { text: "SRI", accent: true, delay: 0.08 },
  { text: "MALLIKA", accent: true, delay: 0.18 },
  { text: "ARDHALA", accent: false, delay: 0.28 },
];

const rotatingDomains = [
  "JAVA FULL STACK DEVELOPER",
  "SPRING BOOT BACKEND ENGINEER",
  "MICROSERVICES & REST API BUILDER",
  "REACT.JS & MYSQL DEVELOPER",
];

const snapshotRows = [
  { label: "Primary Stack", value: "Java • Spring Boot • MySQL" },
  { label: "Frontend", value: "React.js • JavaScript • HTML/CSS" },
  { label: "Current Training", value: "Codegnan IT Solutions (JFS)" },
  { label: "Backend Training", value: "HulkHire Tech (Aug–Sep 2026)" },
  { label: "Education", value: "B.Tech IT '26 • CGPA 8.67 / 10" },
  { label: "Location", value: "Hyderabad, India" },
];

export default function Hero() {
  const [domainIdx, setDomainIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDomainIdx((prev) => (prev + 1) % rotatingDomains.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-teal" id="home">
      <div className="container">
        <div className="hero-teal-grid">
          <div>
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
            >
              {personalInfo.availability}
            </motion.p>

            <h1 className="hero-name-xl" aria-label="SRI MALLIKA ARDHALA">
              {nameWords.map((word) => (
                <span className="hero-word-clip" key={word.text}>
                  <motion.span
                    className={word.accent ? "hero-name-accent" : ""}
                    style={{ display: "inline-block" }}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.6, delay: word.delay, ease }}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Scrolling / Rotating Domain Names */}
            <div className="domain-rotator" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingDomains[domainIdx]}
                  className="domain-rotator-text"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.38, ease }}
                >
                  {rotatingDomains[domainIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.p
              className="hero-minimal-desc"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease }}
            >
              Building reliable server-side applications, RESTful microservices, and clean
              database-driven web experiences with Java, Spring Boot, MySQL, and React.js.
            </motion.p>

            <motion.div
              className="hero-minimal-cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease }}
            >
              <MagneticButton href="#projects" className="btn btn-primary">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </MagneticButton>

              <MagneticButton
                href={personalInfo.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton href="#contact" className="btn btn-outline">
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-links-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
            >
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${personalInfo.email}`}>
                <Mail size={15} />
                <span>{personalInfo.email}</span>
              </a>
            </motion.div>

            <a href="#about" className="scroll-explore">
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ display: "inline-flex" }}
              >
                <ArrowDown size={15} style={{ color: "var(--teal)" }} />
              </motion.span>
              <span>Scroll to explore</span>
            </a>
          </div>

          <motion.aside
            className="hero-snapshot-card"
            aria-label="Developer profile summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
          >
            <div
              className="mono"
              style={{
                fontSize: "0.74rem",
                color: "var(--teal)",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Engineer Snapshot
            </div>
            {snapshotRows.map((row) => (
              <div className="snapshot-row" key={row.label}>
                <span className="snapshot-label">{row.label}</span>
                <span className="snapshot-val">{row.value}</span>
              </div>
            ))}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
