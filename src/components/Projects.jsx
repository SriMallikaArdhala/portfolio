import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Eye, Github, X } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects({ onPlaceholderLink }) {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const handleLinkClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderLink(
        `${label} URL is not configured yet. Add it in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <section className="section section-secondary fade-section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">03. Featured Work</span>
          <h2 className="section-title">Projects That Showcase My Skills</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="card project-card" key={project.id}>
              <div className="project-thumb">
                <span className="project-num">PROJECT {project.number}</span>
                <span className="project-thumb-title">{project.title}</span>
              </div>

              <div className="project-meta">
                <span className="project-role">{project.role}</span>
                <span className="project-duration">{project.duration}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="project-list">
                {project.contributions.slice(0, 3).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="skill-pills">
                {project.technologies.map((tech) => (
                  <span className="pill" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye size={15} />
                  <span>Project Details</span>
                </button>

                <a
                  href={project.githubUrl || "#projects"}
                  target={project.githubUrl ? "_blank" : undefined}
                  rel={project.githubUrl ? "noopener noreferrer" : undefined}
                  className="btn btn-outline btn-sm"
                  onClick={(e) => handleLinkClick(e, project.githubUrl, "GitHub Repository")}
                >
                  <Github size={15} />
                  <span>{project.githubUrl ? "GitHub" : "GitHub (Placeholder)"}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="icon-btn modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <span className="project-num">PROJECT {selectedProject.number}</span>
              <h3 id="project-modal-title" style={{ fontSize: "1.45rem", marginTop: "6px" }}>
                {selectedProject.title}
              </h3>
              <div className="project-meta" style={{ marginTop: "8px" }}>
                <span className="project-role">{selectedProject.role}</span>
                <span className="project-duration">{selectedProject.duration}</span>
              </div>

              <div className="modal-section">
                <h4>Project Overview</h4>
                <p>{selectedProject.overview}</p>
              </div>

              {selectedProject.architectureExplanation && (
                <div className="modal-section">
                  <h4>Architecture Explanation</h4>
                  <p>{selectedProject.architectureExplanation}</p>
                </div>
              )}

              <div className="modal-section">
                <h4>My Contributions</h4>
                <ul>
                  {selectedProject.contributions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.keyFunctionalities && (
                <div className="modal-section">
                  <h4>Key Functionalities</h4>
                  <ul>
                    {selectedProject.keyFunctionalities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-section">
                <h4>Technologies Used</h4>
                <div className="skill-pills">
                  {selectedProject.technologies.map((tech) => (
                    <span className="pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <a
                  href={selectedProject.githubUrl || "#projects"}
                  target={selectedProject.githubUrl ? "_blank" : undefined}
                  rel={selectedProject.githubUrl ? "noopener noreferrer" : undefined}
                  className="btn btn-primary btn-sm"
                  onClick={(e) =>
                    handleLinkClick(e, selectedProject.githubUrl, "GitHub Repository")
                  }
                >
                  <Github size={15} />
                  <span>
                    {selectedProject.githubUrl ? "GitHub Repository" : "GitHub (Configure URL)"}
                  </span>
                </a>

                <a
                  href={selectedProject.liveUrl || "#projects"}
                  target={selectedProject.liveUrl ? "_blank" : undefined}
                  rel={selectedProject.liveUrl ? "noopener noreferrer" : undefined}
                  className="btn btn-outline btn-sm"
                  onClick={(e) => handleLinkClick(e, selectedProject.liveUrl, "Live Demo")}
                >
                  <ExternalLink size={15} />
                  <span>{selectedProject.liveUrl ? "Live Demo" : "Live Demo (Not Configured)"}</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
