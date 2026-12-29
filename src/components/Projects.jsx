import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch, Github } from "lucide-react";
import { githubRepositories, personalInfo, projects } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Projects() {
  const [expanded, setExpanded] = useState({});

  const toggleCaseStudy = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

        {/* Clean 2-Column Project Grid */}
        <div className="project-grid-secondary">
          {projects.map((project, idx) => {
            const isOpen = Boolean(expanded[project.id]);
            return (
              <motion.article
                className="project-row-card"
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                <div>
                  <span className="project-kicker">
                    {project.number} • {project.category} • {project.year}
                  </span>
                  <h3 style={{ fontSize: "1.35rem", marginBottom: "10px", color: "var(--off-white)" }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: "0.94rem", color: "rgba(245, 239, 230, 0.84)" }}>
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

                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <button
                      type="button"
                      className="btn btn-apricot btn-sm"
                      onClick={() => toggleCaseStudy(project.id)}
                      aria-expanded={isOpen}
                    >
                      <span>{isOpen ? "Hide Details" : "View Details"}</span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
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

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="case-study-drawer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <div>
                          <strong className="mono" style={{ fontSize: "0.75rem", color: "var(--peach)" }}>
                            PROBLEM:
                          </strong>
                          <p>{project.problem}</p>
                        </div>
                        <div>
                          <strong className="mono" style={{ fontSize: "0.75rem", color: "var(--peach)" }}>
                            KEY FEATURES:
                          </strong>
                          <ul className="clean-bullets" style={{ marginTop: "6px" }}>
                            {project.features.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="mono" style={{ fontSize: "0.75rem", color: "var(--peach)" }}>
                            MY CONTRIBUTION:
                          </strong>
                          <p>{project.contribution}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* GitHub Repositories Grid */}
        <motion.div
          style={{
            marginTop: "48px",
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
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-repo-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.07, ease }}
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.74rem", color: "var(--lavender)", marginBottom: "6px" }}>
                    {repo.stack}
                  </div>
                  <h4 style={{ fontSize: "1.1rem", color: "var(--off-white)", marginBottom: "8px" }}>
                    {repo.name}
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "rgba(245, 239, 230, 0.78)" }}>
                    {repo.description}
                  </p>
                </div>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--peach)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span>Open Repository</span>
                  <ArrowUpRight size={14} />
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
