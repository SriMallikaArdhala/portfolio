import { ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];

const headlineLines = [
  { text: "Engineering ", em: "Java", suffix: " Backends." },
  { text: "Building Full-Stack Systems.", em: "", suffix: "" },
  { text: "Solving Real Problems.", em: "", suffix: "" },
];

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const apricotX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const apricotY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const lavenderX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const lavenderY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const photoX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="hero"
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-arch-bg" aria-hidden="true">
        <div className="hero-grid-pattern" />
        <div className="hero-grain" />
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, opacity: 0.28 }}
        >
          <motion.line
            x1="0"
            y1="150"
            x2="1200"
            y2="460"
            stroke="#9B9BCB"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease }}
          />
          <motion.line
            x1="840"
            y1="0"
            x2="660"
            y2="720"
            stroke="#E5A66A"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.7, delay: 0.2, ease }}
          />
        </svg>
      </div>

      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
            >
              HELLO, I&apos;M {personalInfo.name.toUpperCase()}
            </motion.p>

            <h1 className="hero-title">
              {headlineLines.map((line, i) => (
                <span key={i} style={{ display: "block", overflow: "hidden" }}>
                  <motion.span
                    style={{ display: "inline-block" }}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.12 + i * 0.12, ease }}
                  >
                    {line.text}
                    {line.em && <em>{line.em}</em>}
                    {line.suffix}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero-role"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease }}
            >
              {personalInfo.role}
            </motion.p>

            <motion.p
              className="hero-desc"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease }}
            >
              2026 B.Tech Information Technology graduate specializing in Java, Spring Boot, REST
              APIs, Microservices, MySQL, and React.js—focused on building reliable server-side
              applications and clean full-stack architecture.
            </motion.p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease }}
            >
              <MagneticButton href="#projects" className="btn btn-apricot">
                <span>View My Work</span>
                <ArrowUpRight size={16} />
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

              <MagneticButton href="#contact" className="btn btn-outline-light">
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.78 }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={14} />
                {personalInfo.location}
              </span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            <a href="#about" className="scroll-indicator">
              <span className="scroll-line-track" aria-hidden="true">
                <motion.span
                  className="scroll-line-runner"
                  animate={{ x: [-14, 30] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
              <span>Scroll to Engineering Journal</span>
            </a>
          </div>

          {/* Asymmetrical Arch-Cutout Portrait Composition with Mouse Parallax */}
          <div className="portrait-composition">
            <motion.div
              className="portrait-backing-apricot"
              style={{ x: apricotX, y: apricotY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              aria-hidden="true"
            />
            <motion.div
              className="portrait-backing-lavender"
              style={{ x: lavenderX, y: lavenderY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              aria-hidden="true"
            />

            <motion.div
              className="portrait-mask-wrap"
              style={{ x: photoX, y: photoY }}
              initial={{
                clipPath: "inset(100% 0% 0% 0%)",
                scale: 1.08,
                rotate: -3,
                opacity: 0.5,
              }}
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                rotate: 0,
                opacity: 1,
              }}
              transition={{ duration: 0.95, delay: 0.25, ease }}
            >
              <img
                src={profileImg}
                alt="Sri Mallika Ardhala — Java Full Stack Developer"
                className="portrait-img"
              />
            </motion.div>

            <motion.div
              className="portrait-identity-tag"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.78, ease }}
            >
              <div>SRI MALLIKA ARDHALA</div>
              <div style={{ color: "var(--apricot)" }}>JAVA • SPRING BOOT • MYSQL</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
