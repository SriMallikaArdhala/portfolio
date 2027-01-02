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
      {/* Subtle Background Portrait (Center-to-Right, Low Opacity, Theme-Blended) */}
      <motion.div
        className="hero-bg-portrait"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
      >
        <img src={profileImg} alt="" className="hero-bg-portrait-img" />
      </motion.div>

      <div className="container">
        <div className="hero-foreground-content">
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

          {/* Rotating Domain Names */}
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

          {/* Concise Recruiter-Focused Summary */}
          <motion.p
            className="hero-recruiter-note"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
          >
            2026 B.Tech IT graduate (CGPA 8.67/10, no active backlogs) trained in Core Java, Spring
            Boot, Microservices, MySQL, and React.js at HulkHire Tech &amp; Codegnan—ready to build
            scalable backend and full-stack software.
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
      </div>
    </section>
  );
}
