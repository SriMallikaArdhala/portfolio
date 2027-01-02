import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, Github, X } from "lucide-react";
import { personalInfo, projects } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const goNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[activeIdx];

  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-index">04</span>
          <div>
            <span className="section-kicker">Featured Java &amp; Full Stack Work</span>
            <h2 className="section-title">Important Projects</h2>
          </div>
        </motion.div>

        <div className="carousel-header-bar">
          <div className="carousel-dots" role="tablist" aria-label="Select project">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === activeIdx}
                aria-label={`Show ${p.title}`}
                className={`carousel-dot ${i === activeIdx ? "active" : ""}`}
                onClick={() => {
                  setDirection(i > activeIdx ? 1 : -1);
                  setActiveIdx(i);
                }}
              />
            ))}
          </div>

          <div className="carousel-controls">
            <span className="mono" style={{ fontSize: "0.8rem", color: "var(--muted)", marginRight: "6px" }}>
              0{activeIdx + 1} / 0{projects.length}
            </span>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goPrev}
              aria-label="Previous project"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goNext}
              aria-label="Next project"
            >
              <ArrowRight size={18} />
            </button>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Github size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="carousel-stage">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={currentProject.id}
              className="project-showcase-card"
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
              transition={{ duration: 0.35, ease }}
            >
              <div>
                <span className="project-kicker">
                  PROJECT {currentProject.number} • {currentProject.category} • {currentProject.year}
                </span>
                <h3 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.95rem)", marginBottom: "12px" }}>
                  {currentProject.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.97rem" }}>
                  {currentProject.summary}
                </p>

                <div className="project-tech-row">
                  {currentProject.technologies.map((tech) => (
                    <span className="tech-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "24px" }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedProject(currentProject)}
                  >
                    <Eye size={15} />
                    <span>View Full Case Study</span>
                  </button>

                  {currentProject.repoUrl ? (
                    <a
                      href={currentProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Github size={15} />
                      <span>Repository</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Github size={15} />
                      <span>GitHub Profile</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-highlights-panel">
                <div
                  className="mono"
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--teal)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  Key Engineering Highlights
                </div>
                <ul className="clean-bullets">
                  {currentProject.features.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Modal Card with Blurred Background */}
      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="modal-backdrop-blur"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="modal-floating-card"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.97 }}
                transition={{ duration: 0.26, ease }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={18} />
                </button>

                <span className="project-kicker">
                  {selectedProject.number} • {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 id="project-modal-title" style={{ fontSize: "1.55rem", paddingRight: "40px" }}>
                  {selectedProject.title}
                </h3>
                <p style={{ marginTop: "10px", color: "var(--muted)" }}>
                  {selectedProject.summary}
                </p>

                <div className="modal-section-block">
                  <h4>Problem Statement</h4>
                  <p>{selectedProject.problem}</p>
                </div>

                <div className="modal-section-block">
                  <h4>Key Features</h4>
                  <ul className="clean-bullets">
                    {selectedProject.features.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section-block">
                  <h4>My Contribution</h4>
                  <p>{selectedProject.contribution}</p>
                </div>

                <div className="modal-section-block">
                  <h4>Technologies Used</h4>
                  <div className="project-tech-row">
                    {selectedProject.technologies.map((tech) => (
                      <span className="tech-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>
                  <a
                    href={selectedProject.repoUrl || personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <span>{selectedProject.repoUrl ? "Open Repository" : "Open GitHub Profile"}</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
