import { ArrowRight, Download, Github, Linkedin, Mail, Mouse } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];

const nameWords = [
  { text: "SRI", accent: true, delay: 0.1 },
  { text: "MALLIKA", accent: true, delay: 0.24 },
  { text: "ARDHALA", accent: false, delay: 0.38 },
];

const domainWords = ["JAVA", "FULL", "STACK", "DEVELOPER"];

export default function Hero() {
  return (
    <section className="hero-minimal" id="home">
      <div className="container">
        <div className="hero-minimal-grid">
          {/* Left Column: Identity */}
          <div>
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              Portfolio • {personalInfo.location}
            </motion.p>

            {/* Special Name Reveal: blur -> sharp + vertical clip-path + upward settle + single peach light sweep */}
            <div className="hero-name-wrap">
              <h1 className="hero-name-main hero-name-sweep" aria-label="SRI MALLIKA ARDHALA">
                {nameWords.map((word) => (
                  <span className="hero-word-clip" key={word.text}>
                    <motion.span
                      className={word.accent ? "hero-word-peach" : "hero-word-cream"}
                      style={{ display: "inline-block" }}
                      initial={{
                        y: "105%",
                        opacity: 0,
                        filter: "blur(10px)",
                      }}
                      animate={{
                        y: "0%",
                        opacity: 1,
                        filter: "blur(0px)",
                      }}
                      transition={{
                        duration: 0.65,
                        delay: word.delay,
                        ease,
                      }}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            {/* Domain: staggered word animation + left-to-right thin underline */}
            <div className="hero-domain-wrap">
              <p className="hero-domain-text" aria-label="JAVA FULL STACK DEVELOPER">
                {domainWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    style={{ display: "inline-block", marginRight: "0.5em" }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.58 + idx * 0.08, ease }}
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
              <motion.div
                className="hero-domain-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.85, ease }}
              />
            </div>

            <motion.p
              className="hero-minimal-desc"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.9, ease }}
            >
              Building reliable applications and meaningful digital experiences through Java and
              full-stack development.
            </motion.p>

            <motion.div
              className="hero-minimal-cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.0, ease }}
            >
              <MagneticButton href="#projects" className="btn btn-apricot">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </MagneticButton>

              <MagneticButton href="#contact" className="btn btn-lavender-outline">
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-links-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 1.1 }}
            >
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={personalInfo.resumePdfUrl} target="_blank" rel="noopener noreferrer">
                <Download size={15} />
                <span>Resume</span>
              </a>
              <a href={`mailto:${personalInfo.email}`}>
                <Mail size={15} />
                <span>Email</span>
              </a>
            </motion.div>

            <a href="#about" className="scroll-explore">
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ display: "inline-flex" }}
              >
                <Mouse size={16} style={{ color: "var(--peach)" }} />
              </motion.span>
              <span>Scroll to explore</span>
            </a>
          </div>

          {/* Right Column: Blended Portrait close to Name */}
          <motion.div
            className="hero-photo-col"
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.3, ease }}
          >
            <motion.div
              className="hero-photo-card"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={profileImg}
                alt="Sri Mallika Ardhala — Java Full Stack Developer"
                className="hero-photo-img"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
