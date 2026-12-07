import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer({ onPlaceholderLink }) {
  const currentYear = new Date().getFullYear();

  const handleExternalClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderLink(
        `${label} profile URL is a placeholder. Set personalInfo.${label.toLowerCase()}Url in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 style={{ fontSize: "1.1rem" }}>{personalInfo.name}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
              {personalInfo.title}
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer Navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a
              href={personalInfo.githubUrl || "#contact"}
              target={personalInfo.githubUrl ? "_blank" : undefined}
              rel={personalInfo.githubUrl ? "noopener noreferrer" : undefined}
              className="icon-btn"
              aria-label="GitHub"
              onClick={(e) => handleExternalClick(e, personalInfo.githubUrl, "GitHub")}
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedinUrl || "#contact"}
              target={personalInfo.linkedinUrl ? "_blank" : undefined}
              rel={personalInfo.linkedinUrl ? "noopener noreferrer" : undefined}
              className="icon-btn"
              aria-label="LinkedIn"
              onClick={(e) => handleExternalClick(e, personalInfo.linkedinUrl, "LinkedIn")}
            >
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="icon-btn" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Designed and developed with passion by {personalInfo.name}.</p>
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
