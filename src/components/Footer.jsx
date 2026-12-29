import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h3 style={{ fontSize: "1.25rem", color: "var(--cream)" }}>{personalInfo.name}</h3>
            <p className="mono" style={{ fontSize: "0.78rem", color: "var(--apricot)", marginTop: "4px" }}>
              Java Full Stack &amp; Backend Developer • 2026 B.Tech IT
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#achievements">Achievements</a>
            <a href="#contact">Contact</a>
          </nav>

          <div style={{ display: "flex", gap: "10px" }}>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn btn-outline-light btn-sm"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Midnight Plum × Apricot Editorial Portfolio — {personalInfo.location}</p>
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
