import { ArrowRight, Code2, Download, Github, Linkedin, Mail, Mouse } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];

const nameLine1 = [
  { text: "SRI", delay: 0.08 },
  { text: "MALLIKA", delay: 0.22 },
];
const nameLine2 = [{ text: "ARDHALA", delay: 0.36 }];

const domainWords = ["JAVA", "FULL", "STACK", "DEVELOPER"];

export default function Hero() {
  return (
    <section className="hero-minimal" id="home">
      {/* Subtle Low-Opacity Blurred Code Editor in Background */}
      <div className="hero-bg-editor" aria-hidden="true">
        <div className="hero-bg-editor-dots">
          <span />
          <span />
          <span />
        </div>
        <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
          {`public class Application {
  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
    System.out.println("Building Reliable Software");
  }
}`}
        </pre>
      </div>

      <div className="container">
        <div className="hero-minimal-grid">
          {/* Left Side — Oversized Editorial Typography */}
          <div>
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              PORTFOLIO &nbsp;•&nbsp; DEVELOPER &nbsp;•&nbsp; INNOVATOR
            </motion.p>

            <div className="hero-name-wrap">
              <h1 className="hero-name-main hero-name-sweep" aria-label="SRI MALLIKA ARDHALA">
                <span style={{ display: "block" }}>
                  {nameLine1.map((word) => (
                    <span className="hero-word-clip" key={word.text}>
                      <motion.span
                        className="hero-word-peach"
                        style={{ display: "inline-block" }}
                        initial={{ y: "105%", opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.65, delay: word.delay, ease }}
                      >
                        {word.text}
                      </motion.span>
                    </span>
                  ))}
                </span>
                <span style={{ display: "block" }}>
                  {nameLine2.map((word) => (
                    <span className="hero-word-clip" key={word.text}>
                      <motion.span
                        className="hero-word-cream"
                        style={{ display: "inline-block" }}
                        initial={{ y: "105%", opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.65, delay: word.delay, ease }}
                      >
                        {word.text}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <motion.div
              className="hero-domain-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.55, ease }}
            />

            <div className="hero-domain-wrap">
              <div className="hero-domain-pill">
                <Code2 size={16} style={{ color: "var(--peach)" }} />
                <p className="hero-domain-text" aria-label="JAVA FULL STACK DEVELOPER">
                  {domainWords.map((word, idx) => (
                    <motion.span
                      key={word}
                      style={{ display: "inline-block", marginRight: idx < domainWords.length - 1 ? "0.45em" : 0 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.58 + idx * 0.08, ease }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              </div>
            </div>

            <motion.p
              className="hero-minimal-desc"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.85, ease }}
            >
              Building reliable applications and meaningful digital experiences through Java and
              full-stack development.
            </motion.p>

            <motion.div
              className="hero-minimal-cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.95, ease }}
            >
              <MagneticButton href="#projects" className="btn btn-apricot">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </MagneticButton>

              <MagneticButton href="#contact" className="btn btn-lavender-outline">
                <span>Let&apos;s Connect</span>
                <ArrowRight size={16} />
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-links-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 1.05 }}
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

          {/* Right Side — Seamless Feathered Portrait Merging into Background */}
          <motion.div
            className="hero-photo-col"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            <div className="hero-photo-card">
              <img
                src={profileImg}
                alt="Sri Mallika Ardhala — Java Full Stack Developer"
                className="hero-portrait-blend"
              />
            </div>

            <div className="hero-tech-rail" aria-hidden="true">
              <div className="hero-tech-chip">
                <strong>Java</strong>
              </div>
              <div className="hero-tech-chip">
                <strong>Spring Boot</strong>
              </div>
              <div className="hero-tech-chip">
                <strong>React</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
