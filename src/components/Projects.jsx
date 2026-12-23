import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import { personalInfo, projects } from "../data/portfolioData";

function ProjectPreview({ project }) {
  if (project.id === "ecommerce-web-app") {
    return (
      <svg viewBox="0 0 420 210" width="100%" role="img" aria-label="E-Commerce Web Application preview">
        <rect x="8" y="8" width="404" height="194" rx="12" fill="#181822" stroke="#2f2f40" />
        <rect x="24" y="26" width="168" height="158" rx="10" fill="#22222d" stroke="#FF4D4D" strokeOpacity="0.6" />
        <text x="38" y="48" fill="#FF9233" fontSize="11" fontFamily="JetBrains Mono, monospace">
          REACT.JS UI
        </text>
        <rect x="38" y="62" width="140" height="32" rx="6" fill="#15151d" />
        <text x="48" y="82" fill="#fff" fontSize="10">Product Catalog</text>
        <rect x="38" y="102" width="140" height="32" rx="6" fill="#15151d" />
        <text x="48" y="122" fill="#fff" fontSize="10">Shopping Cart</text>
        <rect x="38" y="142" width="140" height="28" rx="6" fill="#FFE14D" fillOpacity="0.16" />
        <text x="48" y="160" fill="#FFE14D" fontSize="10" fontFamily="JetBrains Mono, monospace">
          REST APIs →
        </text>
        <rect x="218" y="26" width="178" height="72" rx="10" fill="#22222d" stroke="#52D273" strokeOpacity="0.6" />
        <text x="232" y="48" fill="#52D273" fontSize="11" fontFamily="JetBrains Mono, monospace">
          SPRING BOOT
        </text>
        <text x="232" y="70" fill="#b4b4c7" fontSize="10">Auth • Orders • Products</text>
        <rect x="218" y="112" width="178" height="72" rx="10" fill="#22222d" stroke="#36CFC9" strokeOpacity="0.6" />
        <text x="232" y="134" fill="#36CFC9" fontSize="11" fontFamily="JetBrains Mono, monospace">
          MYSQL + JDBC
        </text>
        <text x="232" y="156" fill="#b4b4c7" fontSize="10">Relational Persistence</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 210" width="100%" role="img" aria-label="Payment Integration System preview">
      <rect x="8" y="8" width="404" height="194" rx="12" fill="#181822" stroke="#2f2f40" />
      <rect x="24" y="30" width="112" height="150" rx="10" fill="#22222d" stroke="#36CFC9" strokeOpacity="0.6" />
      <text x="34" y="54" fill="#36CFC9" fontSize="10" fontFamily="JetBrains Mono, monospace">PAYMENT SVC</text>
      <text x="34" y="78" fill="#fff" fontSize="10">Spring Boot</text>
      <text x="34" y="98" fill="#b4b4c7" fontSize="10">Microservice</text>

      <rect x="154" y="30" width="112" height="150" rx="10" fill="#22222d" stroke="#A66BFF" strokeOpacity="0.6" />
      <text x="164" y="54" fill="#A66BFF" fontSize="10" fontFamily="JetBrains Mono, monospace">PAYPAL API</text>
      <text x="164" y="78" fill="#fff" fontSize="10">Provider Bridge</text>
      <text x="164" y="98" fill="#b4b4c7" fontSize="10">REST Calls</text>

      <rect x="284" y="30" width="112" height="150" rx="10" fill="#22222d" stroke="#F05BCB" strokeOpacity="0.6" />
      <text x="294" y="54" fill="#F05BCB" fontSize="10" fontFamily="JetBrains Mono, monospace">MYSQL DB</text>
      <text x="294" y="78" fill="#fff" fontSize="10">Transactions</text>
      <text x="294" y="98" fill="#b4b4c7" fontSize="10">Audit Records</text>
    </svg>
  );
}

export default function Projects({ onNotice }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const handleGitHub = (e, project) => {
    if (!project.githubUrl) {
      e.preventDefault();
      onNotice(
        `Repository link for "${project.title}" is not yet configured. Visit ${personalInfo.githubUrl} for Sri Mallika's GitHub.`
      );
    }
  };

  return (
    <section className="section section-alt reveal" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">03 / Projects</span>
          <h2 className="section-title">
            Featured <span className="accent-text">Projects</span>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div>
                <div className="project-preview">
                  <ProjectPreview project={project} />
                </div>

                <div className="project-meta">
                  <span style={{ color: "var(--primary)", fontWeight: 600 }}>
                    PROJECT {project.number} • {project.role}
                  </span>
                  <span style={{ color: "var(--muted)" }}>{project.duration}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="pill-list">
                  {project.technologies.map((tech) => (
                    <span className="skill-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelected(project)}
                >
                  <Eye size={15} />
                  <span>Project Details</span>
                </button>

                <a
                  href={project.githubUrl || personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-yellow btn-sm"
                  onClick={(e) => handleGitHub(e, project)}
                >
                  <Github size={15} />
                  <span>{project.githubUrl ? "GitHub" : "GitHub Profile"}</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="icon-btn modal-close"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </button>

              <span className="mono" style={{ fontSize: "0.78rem", color: "var(--r-cyan)" }}>
                PROJECT {selected.number} • {selected.role}
              </span>
              <h3 id="modal-title" style={{ fontSize: "1.5rem", marginTop: "6px" }}>
                {selected.title}
              </h3>
              <p className="mono" style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "4px" }}>
                {selected.duration}
              </p>

              <div className="modal-block">
                <h4>Overview</h4>
                <p>{selected.overview}</p>
              </div>

              {selected.architectureExplanation && (
                <div className="modal-block">
                  <h4>Architecture</h4>
                  <p>{selected.architectureExplanation}</p>
                </div>
              )}

              <div className="modal-block">
                <h4>My Contributions</h4>
                <ul>
                  {selected.contributions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              {selected.keyFunctionalities && (
                <div className="modal-block">
                  <h4>Key Functionalities</h4>
                  <ul>
                    {selected.keyFunctionalities.map((k, idx) => (
                      <li key={idx}>{k}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-block">
                <h4>Technologies</h4>
                <div className="pill-list">
                  {selected.technologies.map((tech) => (
                    <span className="skill-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
