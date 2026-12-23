import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h3 style={{ fontSize: "1.12rem" }}>{personalInfo.name}</h3>
            <p className="mono" style={{ fontSize: "0.8rem", color: "var(--primary)", marginTop: "2px" }}>
              Full Stack Java Developer
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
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
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="icon-btn" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Designed &amp; developed by {personalInfo.name}.</p>
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
