import { useState } from "react";
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onResumeClick,
  onPlaceholderLink,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  const handleExternalClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderLink(
        `${label} profile URL is a placeholder. Set personalInfo.${label.toLowerCase()}Url in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="nav-logo">
          <span>{personalInfo.logo.split(".")[0]}</span>
          <span className="nav-logo-accent">.dev</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={personalInfo.githubUrl || "#contact"}
            target={personalInfo.githubUrl ? "_blank" : undefined}
            rel={personalInfo.githubUrl ? "noopener noreferrer" : undefined}
            className="icon-btn"
            aria-label="GitHub profile (placeholder until configured)"
            title={personalInfo.githubUrl ? "GitHub" : "GitHub (Configure URL)"}
            onClick={(e) => handleExternalClick(e, personalInfo.githubUrl, "GitHub")}
          >
            <Github size={17} />
          </a>

          <a
            href={personalInfo.linkedinUrl || "#contact"}
            target={personalInfo.linkedinUrl ? "_blank" : undefined}
            rel={personalInfo.linkedinUrl ? "noopener noreferrer" : undefined}
            className="icon-btn"
            aria-label="LinkedIn profile (placeholder until configured)"
            title={personalInfo.linkedinUrl ? "LinkedIn" : "LinkedIn (Configure URL)"}
            onClick={(e) => handleExternalClick(e, personalInfo.linkedinUrl, "LinkedIn")}
          >
            <Linkedin size={17} />
          </a>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onResumeClick}
            title={
              personalInfo.resumePdfUrl
                ? "Download Resume PDF"
                : "Resume PDF placeholder — configure public/resume.pdf"
            }
          >
            <Download size={15} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title="Toggle light/dark theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
