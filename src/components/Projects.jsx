import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import { personalInfo, projects } from "../data/portfolioData";

function ProjectVisual({ project }) {
  if (project.id === "ecommerce-web-app") {
    return (
      <svg
        viewBox="0 0 420 240"
        width="100%"
        role="img"
        aria-label="E-Commerce Web Application architecture visual"
        className="project-visual-inner"
      >
        <rect x="12" y="12" width="396" height="216" rx="14" fill="#161b13" stroke="#2d3824" />
        <rect x="28" y="30" width="165" height="180" rx="10" fill="#1d2418" stroke="#c6f432" strokeOpacity="0.45" />
        <text x="42" y="54" fill="#c6f432" fontSize="11" fontFamily="JetBrains Mono, monospace">
          REACT STOREFRONT
        </text>
        <rect x="42" y="68" width="136" height="36" rx="6" fill="#10120f" />
        <text x="52" y="90" fill="#f5f5eb" fontSize="10" fontFamily="Inter, sans-serif">
          Product Listings &amp; Details
        </text>
        <rect x="42" y="114" width="136" height="36" rx="6" fill="#10120f" />
        <text x="52" y="136" fill="#f5f5eb" fontSize="10" fontFamily="Inter, sans-serif">
          Shopping Cart &amp; Auth
        </text>
        <rect x="42" y="160" width="136" height="34" rx="6" fill="#c6f432" fillOpacity="0.16" />
        <text x="52" y="181" fill="#c6f432" fontSize="10" fontFamily="JetBrains Mono, monospace">
          REST API Calls →
        </text>

        <rect x="225" y="30" width="165" height="82" rx="10" fill="#1d2418" stroke="#ffd84d" strokeOpacity="0.45" />
        <text x="239" y="54" fill="#ffd84d" fontSize="11" fontFamily="JetBrains Mono, monospace">
          SPRING BOOT API
        </text>
        <text x="239" y="76" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
          Products • Customers
        </text>
        <text x="239" y="94" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
          Order Management
        </text>

        <rect x="225" y="128" width="165" height="82" rx="10" fill="#1d2418" stroke="#c6f432" strokeOpacity="0.35" />
        <text x="239" y="152" fill="#c6f432" fontSize="11" fontFamily="JetBrains Mono, monospace">
          MYSQL + JDBC
        </text>
        <text x="239" y="174" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
          Relational Tables &amp;
        </text>
        <text x="239" y="192" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
          Persistent Orders
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 240"
      width="100%"
      role="img"
      aria-label="Payment Integration System microservices visual"
      className="project-visual-inner"
    >
      <rect x="12" y="12" width="396" height="216" rx="14" fill="#161b13" stroke="#2d3824" />
      <rect x="28" y="34" width="112" height="172" rx="10" fill="#1d2418" stroke="#ffd84d" strokeOpacity="0.5" />
      <text x="40" y="60" fill="#ffd84d" fontSize="10" fontFamily="JetBrains Mono, monospace">
        PAYMENT SVC
      </text>
      <text x="40" y="84" fill="#f5f5eb" fontSize="10" fontFamily="Inter, sans-serif">
        Request Handler
      </text>
      <text x="40" y="106" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
        Spring Boot
      </text>
      <rect x="40" y="136" width="88" height="28" rx="6" fill="#ffd84d" fillOpacity="0.16" />
      <text x="50" y="154" fill="#ffd84d" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        POST /pay
      </text>

      <rect x="156" y="34" width="112" height="172" rx="10" fill="#1d2418" stroke="#c6f432" strokeOpacity="0.5" />
      <text x="168" y="60" fill="#c6f432" fontSize="10" fontFamily="JetBrains Mono, monospace">
        PROVIDER SVC
      </text>
      <text x="168" y="84" fill="#f5f5eb" fontSize="10" fontFamily="Inter, sans-serif">
        PayPal APIs
      </text>
      <text x="168" y="106" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
        REST Bridge
      </text>
      <rect x="168" y="136" width="88" height="28" rx="6" fill="#c6f432" fillOpacity="0.16" />
      <text x="176" y="154" fill="#c6f432" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Verified OK
      </text>

      <rect x="284" y="34" width="108" height="172" rx="10" fill="#1d2418" stroke="#ffd84d" strokeOpacity="0.4" />
      <text x="296" y="60" fill="#ffd84d" fontSize="10" fontFamily="JetBrains Mono, monospace">
        MYSQL DB
      </text>
      <text x="296" y="84" fill="#f5f5eb" fontSize="10" fontFamily="Inter, sans-serif">
        Transactions
      </text>
      <text x="296" y="106" fill="#a6ad9a" fontSize="10" fontFamily="Inter, sans-serif">
        Payment Logs
      </text>
      <rect x="296" y="136" width="84" height="28" rx="6" fill="#10120f" />
      <text x="306" y="154" fill="#a6ad9a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Audit Trail
      </text>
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

  const handleGitHubClick = (e, project) => {
    if (!project.githubUrl) {
      e.preventDefault();
      onNotice(
        `Project repository link for "${project.title}" is not yet configured. Visit ${personalInfo.githubUrl} to view Sri Mallika's repositories.`
      );
    }
  };

  return (
    <section className="section section-alt reveal" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">03 / Featured Projects</span>
          <h2 className="section-title">
            Selected <span className="highlight-yellow">Engineering</span> Work
          </h2>
        </div>

        <div className="projects-stack">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`project-showcase ${project.variant} ${idx % 2 === 1 ? "reversed" : ""}`}
            >
              <div className="project-visual-box">
                <ProjectVisual project={project} />
              </div>

              <div className="project-info">
                <div className="project-meta-row">
                  <span className="project-role-tag">
                    PROJECT {project.number} • {project.role}
                  </span>
                  <span className="project-date">{project.duration}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="skill-tags">
                  {project.technologies.map((tech) => (
                    <span className="skill-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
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
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => handleGitHubClick(e, project)}
                  >
                    <Github size={15} />
                    <span>{project.githubUrl ? "GitHub" : "GitHub Profile"}</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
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
            aria-labelledby="modal-project-title"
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

              <span className="project-role-tag mono" style={{ fontSize: "0.78rem" }}>
                PROJECT {selected.number} • {selected.role}
              </span>
              <h3 id="modal-project-title" style={{ fontSize: "1.55rem", marginTop: "6px" }}>
                {selected.title}
              </h3>
              <p className="project-date mono" style={{ fontSize: "0.82rem", marginTop: "4px" }}>
                {selected.duration}
              </p>

              <div className="modal-block">
                <h4>Overview</h4>
                <p>{selected.overview}</p>
              </div>

              {selected.architectureExplanation && (
                <div className="modal-block">
                  <h4>Architecture Explanation</h4>
                  <p>{selected.architectureExplanation}</p>
                </div>
              )}

              <div className="modal-block">
                <h4>My Contributions</h4>
                <ul>
                  {selected.contributions.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              {selected.keyFunctionalities && (
                <div className="modal-block">
                  <h4>Key Functionalities</h4>
                  <ul>
                    {selected.keyFunctionalities.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-block">
                <h4>Technologies Used</h4>
                <div className="skill-tags">
                  {selected.technologies.map((tech) => (
                    <span className="skill-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <a
                  href={selected.githubUrl || personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  onClick={(e) => handleGitHubClick(e, selected)}
                >
                  <Github size={15} />
                  <span>{selected.githubUrl ? "GitHub Repository" : "GitHub Profile"}</span>
                </a>

                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
