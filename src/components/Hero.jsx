import { useEffect, useState } from "react";
import { ArrowRight, Code2, Database, Download, Github, Layers, Linkedin, Mail, Server } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";

const techHighlights = ["Java", "Spring Boot", "React.js", "MySQL"];

export default function Hero({ onResumeClick, onPlaceholderLink }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % techHighlights.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const handleExternalClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderLink(
        `${label} profile URL is a placeholder. Set personalInfo.${label.toLowerCase()}Url in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <section className="hero section" id="home">
      <div className="hero-glow-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <p className="hero-intro">HELLO, I&apos;M</p>
          <h1 className="hero-name">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>
          <div className="hero-role-row">
            <span>{personalInfo.title}</span>
            <span aria-hidden="true">•</span>
            <span className="hero-animated-stack">
              {techHighlights[index]}
              <span className="hero-cursor">|</span>
            </span>
          </div>
          <p className="hero-desc">{personalInfo.heroDescription}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Projects</span>
              <ArrowRight size={17} />
            </a>
            <button type="button" className="btn btn-outline" onClick={onResumeClick}>
              <Download size={17} />
              <span>Download Resume</span>
            </button>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personalInfo.githubUrl || "#contact"}
              target={personalInfo.githubUrl ? "_blank" : undefined}
              rel={personalInfo.githubUrl ? "noopener noreferrer" : undefined}
              className="social-pill"
              onClick={(e) => handleExternalClick(e, personalInfo.githubUrl, "GitHub")}
            >
              <Github size={15} />
              <span>GitHub</span>
              {!personalInfo.githubUrl && <span className="placeholder-tag">Placeholder</span>}
            </a>

            <a
              href={personalInfo.linkedinUrl || "#contact"}
              target={personalInfo.linkedinUrl ? "_blank" : undefined}
              rel={personalInfo.linkedinUrl ? "noopener noreferrer" : undefined}
              className="social-pill"
              onClick={(e) => handleExternalClick(e, personalInfo.linkedinUrl, "LinkedIn")}
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
              {!personalInfo.linkedinUrl && <span className="placeholder-tag">Placeholder</span>}
            </a>

            <a href={`mailto:${personalInfo.email}`} className="social-pill">
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <div className="profile-glow" aria-hidden="true" />
            <img
              src={profileImg}
              alt="Sri Mallika Ardhala — Java Full Stack Developer"
              className="profile-photo"
            />
            <div className="float-badge fb-1">
              <Code2 size={14} />
              <span>Java</span>
            </div>
            <div className="float-badge fb-2">
              <Server size={14} />
              <span>Spring Boot</span>
            </div>
            <div className="float-badge fb-3">
              <Layers size={14} />
              <span>React.js</span>
            </div>
            <div className="float-badge fb-4">
              <Database size={14} />
              <span>MySQL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
