import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, GitBranch, Github, X } from "lucide-react";
import { githubRepositories, personalInfo, projects } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section className="section surface-cream" id="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="section-index">04</span>
          <div>
            <span className="section-kicker">Java Full Stack &amp; Backend Work</span>
            <h2 className="section-title">Selected Projects</h2>
          </div>
        </motion.div>

        {/* 4 Project Thumbnails (2x2 Grid) — clicking opens floating blurred modal */}
        <div className="project-grid-secondary">
          {projects.map((project, idx) => (
            <motion.article
              className="project-thumb-card"
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.01 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease }}
              onClick={() => setSelectedProject(project)}
              tabIndex={0}
              role="button"
              aria-label={`Open details for ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <div>
                <span className="project-kicker">
                  {project.number} • {project.category} • {project.year}
                </span>
                <h3 style={{ fontSize: "1.32rem", marginBottom: "10px", color: "var(--off-white)" }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: "0.93rem", color: "rgba(245, 239, 230, 0.82)" }}>
                  {project.summary}
                </p>
                <div className="project-tech-row">
                  {project.technologies.map((tech) => (
                    <span className="tech-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "8px" }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="btn btn-apricot btn-sm"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye size={15} />
                  <span>View Details</span>
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-sm"
                  >
                    <span>Source Repo</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* 4 GitHub Repositories (2x2 Grid) */}
        <motion.div
          style={{
            marginTop: "40px",
            padding: "32px",
            backgroundColor: "var(--bg-elevated)",
            color: "var(--off-white)",
            border: "1px solid var(--rule-light)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, ease }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <GitBranch size={18} style={{ color: "var(--peach)" }} />
              <span className="mono" style={{ fontSize: "0.86rem", color: "var(--peach)" }}>
                GitHub Repositories — @SriMallikaArdhala
              </span>
            </div>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-apricot btn-sm"
            >
              <Github size={15} />
              <span>GitHub Profile</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="github-grid">
            {githubRepositories.map((repo, i) => (
              <motion.article
                key={repo.name}
                className="github-repo-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, scale: 1.01 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.07, ease }}
                onClick={() => setSelectedProject(repo)}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${repo.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(repo);
                  }
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.74rem", color: "var(--lavender)", marginBottom: "6px" }}>
                    {repo.stack}
                  </div>
                  <h4 style={{ fontSize: "1.12rem", color: "var(--off-white)", marginBottom: "8px" }}>
                    {repo.name}
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "rgba(245, 239, 230, 0.78)" }}>
                    {repo.description}
                  </p>
                </div>

                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="btn btn-apricot btn-sm"
                    onClick={() => setSelectedProject(repo)}
                  >
                    <Eye size={14} />
                    <span>View Details</span>
                  </button>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-sm"
                  >
                    <span>Open Repository</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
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
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ duration: 0.28, ease }}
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
                <h3 id="project-modal-title" style={{ fontSize: "1.6rem", color: "var(--off-white)", paddingRight: "40px" }}>
                  {selectedProject.title}
                </h3>
                <p style={{ marginTop: "10px", color: "rgba(245, 239, 230, 0.85)" }}>
                  {selectedProject.summary || selectedProject.description}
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
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-apricot btn-sm"
                    >
                      <span>Open Source Repository</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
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
