import { ArrowRight, Code2, Download, Github, Laptop, Linkedin, Mail, Mouse } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];
const firstLine = "Sri Mallika".split("");
const secondLine = "Ardhala".split("");

export default function Hero() {
  return (
    <section className="hero-ref" id="home">
      <div className="container">
        <div className="hero-ref-grid">
          {/* Left Typography Column */}
          <div>
            <motion.div
              className="hero-hello"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease }}
            >
              <span>HELLO, I&apos;M</span>
              <span className="hero-hello-line" aria-hidden="true" />
            </motion.div>

            <h1 className="hero-name-display" aria-label="Sri Mallika Ardhala">
              <span className="name-line-peach">
                {firstLine.map((ch, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + idx * 0.03, ease }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <span className="name-line-cream">
                {secondLine.map((ch, idx) => (
                  <motion.span
                    key={`s-${idx}`}
                    style={{ display: "inline-block" }}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.42 + idx * 0.035, ease }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.div
              className="name-underline"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.65, ease }}
            />

            <motion.div
              className="domain-pill"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.72, ease }}
            >
              <span className="domain-icon-circle" aria-hidden="true">
                <Code2 size={15} />
              </span>
              <span className="domain-label-text">
                <span style={{ color: "var(--peach)" }}>JAVA</span> FULL STACK DEVELOPER
              </span>
            </motion.div>

            <motion.p
              className="hero-ref-desc"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.82, ease }}
            >
              I&apos;m a Java and Full-Stack Developer, passionate about building scalable,
              efficient and user-centric software solutions.
            </motion.p>

            <motion.div
              className="hero-ref-cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.92, ease }}
            >
              <MagneticButton href="#projects" className="btn btn-apricot">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </MagneticButton>

              <MagneticButton
                href={personalInfo.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-social-strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 1.02 }}
            >
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="social-circle"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <span className="social-motto">Code • Build • Innovate</span>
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

          {/* Center-Right Workspace Stage */}
          <div className="workspace-stage">
            {/* Floating Java/Spring Boot Code Editor + Tech Labels */}
            <motion.div
              className="editor-and-badges"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease }}
            >
              <div className="java-editor-card" aria-label="Spring Boot Java code snippet">
                <div className="java-editor-bar">
                  <div className="editor-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="mono" style={{ fontSize: "0.68rem", color: "var(--muted)" }}>
                    ApiController.java
                  </span>
                </div>
                <pre className="java-editor-code">
                  <code>
                    <span className="tok-ann">@RestController</span>
                    {"\n"}
                    <span className="tok-kw">public class</span> ApiController &#123;
                    {"\n  "}
                    <span className="tok-ann">@GetMapping</span>(
                    <span className="tok-str">&quot;/stack&quot;</span>){"\n  "}
                    <span className="tok-kw">public</span> String stack() &#123;
                    {"\n    "}
                    <span className="tok-kw">return</span>{" "}
                    <span className="tok-str">&quot;Java + Spring Boot&quot;</span>;
                    <span className="editor-cursor" aria-hidden="true" />
                    {"\n  "}&#125;{"\n"}&#125;
                  </code>
                </pre>
              </div>

              <div className="stack-badges-row">
                <div className="stack-badge-box">
                  <strong>Java</strong>
                  <span>Core &amp; OOP</span>
                </div>
                <div className="stack-badge-box">
                  <strong>Spring Boot</strong>
                  <span>REST &amp; MVC</span>
                </div>
                <div className="stack-badge-box">
                  <strong>React</strong>
                  <span>Frontend UI</span>
                </div>
              </div>
            </motion.div>

            {/* Real Portrait Seated in Chair at Laptop Desk */}
            <motion.div
              className="desk-portrait-scene"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.35, ease }}
            >
              <div className="desk-quote" aria-hidden="true">
                Dream Big
                <br />
                Build Better
              </div>

              <div className="chair-backrest" aria-hidden="true" />

              <div className="real-portrait-wrap">
                <img
                  src={profileImg}
                  alt="Sri Mallika Ardhala — Java Full Stack Developer"
                  className="real-portrait-img"
                />
              </div>

              <div className="desk-foreground" aria-hidden="true">
                <div className="desk-props-row">
                  <div className="desk-books">
                    <span className="desk-book">Java</span>
                    <span className="desk-book">Spring Boot</span>
                    <span className="desk-book">System Design</span>
                  </div>
                  <span className="desk-mug">&lt;/&gt;</span>
                  <div className="desk-laptop">
                    <Laptop size={26} style={{ color: "var(--peach)", opacity: 0.85 }} />
                  </div>
                </div>
                <div className="desk-surface-bar" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
