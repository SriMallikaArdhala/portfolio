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

const introText =
  "I am looking for an opportunity to prove my potential and contribute value to your organization. As a fresher, I bring strong technical knowledge, quick learning ability, adaptability, and a positive attitude towards challenges. I may not know everything today, but I am confident in my ability to learn and grow. If you hire me, I will take responsibility, work sincerely, collaborate with the team, and give my best to contribute to the company's success.";

const introWords = introText.split(" ");

export default function Hero() {
  const [domainIdx, setDomainIdx] = useState(0);
  const [wordCount, setWordCount] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDomainIdx((prev) => (prev + 1) % rotatingDomains.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const delay = wordCount >= introWords.length ? 2600 : 140;
    const timer = setTimeout(() => {
      setWordCount((prev) => (prev >= introWords.length ? 1 : prev + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [wordCount]);

  return (
    <section className="hero-teal" id="home">
      <motion.div
        className="hero-right-bg"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <img src={profileImg} alt="" className="hero-photo-full" />
      </motion.div>

      <div className="container hero-container">
        <div className="hero-split-grid">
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

          {/* Right Bottom: Looping Word-by-Word Plain Text Over Portrait (No Card, No Heading) */}
          <div className="hero-right-about-col">
            <div className="hero-typewriter-stack">
              <p className="hero-typewriter-overlay hero-typewriter-sizer" aria-hidden="true">
                {introText}
              </p>
              <p className="hero-typewriter-overlay" aria-live="off">
                {introWords.slice(0, wordCount).join(" ")}
                <span className="typewriter-cursor" aria-hidden="true" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
