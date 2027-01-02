import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h3 style={{ fontSize: "1.22rem" }}>{personalInfo.name}</h3>
            <p className="mono" style={{ fontSize: "0.78rem", color: "rgba(255, 255, 255, 0.85)", marginTop: "4px" }}>
              Java Full Stack &amp; Backend Developer • 2026 B.Tech IT
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </nav>

          <div style={{ display: "flex", gap: "10px" }}>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-social-btn"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{personalInfo.location}</p>
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
