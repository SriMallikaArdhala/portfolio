import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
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
      {/* Right-Half Blended Background Portrait (Desktop: center to right edge; Mobile: full bg) */}
      <motion.div
        className="hero-right-bg"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <img src={profileImg} alt="" className="hero-photo-full" />
      </motion.div>

      <div className="container">
        <div className="hero-split-grid">
          {/* Left Column: Starts from Container Left Margin */}
          <div className="hero-left-col">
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

            <motion.div
              className="hero-minimal-cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease }}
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
              transition={{ duration: 0.5, delay: 0.55 }}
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

            <a href="#skills" className="scroll-explore">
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

          {/* Right Bottom: Theme-Matched Floating About Card over Blended Portrait */}
          <div className="hero-right-about-col">
            <motion.div
              className="hero-floating-about"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease }}
            >
              <span className="hero-floating-about-kicker">About Me</span>
              <p>
                2026 B.Tech IT graduate (8.67/10 CGPA, no backlogs) specializing in Core Java,
                Spring Boot, REST APIs, Microservices, MySQL, and React.js. Trained at HulkHire
                Tech on PayPal payment services and currently honing full-stack engineering at
                Codegnan—ready to build reliable software from day one.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
