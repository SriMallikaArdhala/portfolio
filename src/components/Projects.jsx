import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch, Github } from "lucide-react";
import { githubRepositories, personalInfo, projects } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

function ProjectDiagram({ id }) {
  if (id === "vendorguard") {
    return (
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="VendorGuard contract lifecycle workflow diagram">
        <rect x="10" y="10" width="440" height="200" fill="#1B1A2C" stroke="#9B9BCB" strokeOpacity="0.3" />
        <rect x="24" y="32" width="92" height="68" fill="#2F2E48" stroke="#E5A66A" />
        <text x="34" y="60" fill="#F0E8D8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">01. Onboard</text>
        <text x="34" y="78" fill="#9B9BCB" fontSize="9.5">Vendor KYC</text>

        <rect x="132" y="32" width="92" height="68" fill="#2F2E48" stroke="#9B9BCB" />
        <text x="142" y="60" fill="#F0E8D8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">02. Create</text>
        <text x="142" y="78" fill="#9B9BCB" fontSize="9.5">Versions &amp; Docs</text>

        <rect x="240" y="32" width="92" height="68" fill="#2F2E48" stroke="#9B9BCB" />
        <text x="250" y="60" fill="#F0E8D8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">03. Track</text>
        <text x="250" y="78" fill="#9B9BCB" fontSize="9.5">Admin / Vendor</text>

        <rect x="348" y="32" width="88" height="68" fill="#25243A" stroke="#E5A66A" />
        <text x="358" y="60" fill="#E5A66A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">04. Alert</text>
        <text x="358" y="78" fill="#F0E8D8" fontSize="9.5">Expiry Notice</text>

        <rect x="24" y="122" width="412" height="64" fill="#25243A" stroke="#E5A66A" strokeOpacity="0.4" />
        <text x="38" y="150" fill="#E5A66A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          SPRING BOOT REST APIs + NORMALIZED MYSQL SCHEMA
        </text>
        <text x="38" y="170" fill="#F0E8D8" fontSize="10">
          Role-Based Dashboards • Contract Lifecycle Persistence
        </text>
      </svg>
    );
  }

  if (id === "payment-integration-system") {
    return (
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="Payment Integration System microservices diagram">
        <rect x="10" y="10" width="440" height="200" fill="#1B1A2C" stroke="#9B9BCB" strokeOpacity="0.3" />
        <rect x="24" y="36" width="122" height="148" fill="#2F2E48" stroke="#E5A66A" />
        <text x="36" y="64" fill="#E5A66A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">PAYMENT SVC</text>
        <text x="36" y="88" fill="#F0E8D8" fontSize="10">Spring Boot</text>
        <text x="36" y="108" fill="#9B9BCB" fontSize="9.5">Request Handler</text>

        <rect x="168" y="36" width="122" height="148" fill="#2F2E48" stroke="#9B9BCB" />
        <text x="180" y="64" fill="#9B9BCB" fontSize="10.5" fontFamily="JetBrains Mono, monospace">PAYPAL API</text>
        <text x="180" y="88" fill="#F0E8D8" fontSize="10">Provider Bridge</text>
        <text x="180" y="108" fill="#9B9BCB" fontSize="9.5">REST Calls</text>

        <rect x="312" y="36" width="124" height="148" fill="#25243A" stroke="#E5A66A" />
        <text x="324" y="64" fill="#E5A66A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">MYSQL DB</text>
        <text x="324" y="88" fill="#F0E8D8" fontSize="10">Transactions</text>
        <text x="324" y="108" fill="#9B9BCB" fontSize="9.5">Audit Records</text>
      </svg>
    );
  }

  if (id === "bank-management-system") {
    return (
      <svg viewBox="0 0 380 140" width="100%" role="img" aria-label="Bank Management System Servlets JSP JDBC architecture">
        <rect x="8" y="8" width="364" height="124" fill="#1B1A2C" stroke="#9B9BCB" strokeOpacity="0.3" />
        <rect x="22" y="28" width="102" height="84" fill="#2F2E48" stroke="#E5A66A" />
        <text x="32" y="56" fill="#E5A66A" fontSize="10" fontFamily="JetBrains Mono, monospace">JSP Views</text>
        <text x="32" y="76" fill="#F0E8D8" fontSize="9.5">Admin &amp; User</text>

        <rect x="139" y="28" width="102" height="84" fill="#2F2E48" stroke="#9B9BCB" />
        <text x="149" y="56" fill="#9B9BCB" fontSize="10" fontFamily="JetBrains Mono, monospace">Servlets</text>
        <text x="149" y="76" fill="#F0E8D8" fontSize="9.5">Fund Transfers</text>

        <rect x="256" y="28" width="102" height="84" fill="#25243A" stroke="#E5A66A" />
        <text x="266" y="56" fill="#E5A66A" fontSize="10" fontFamily="JetBrains Mono, monospace">JDBC + MySQL</text>
        <text x="266" y="76" fill="#F0E8D8" fontSize="9.5">Ledger History</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 140" width="100%" role="img" aria-label="E-Commerce Web Application Spring Boot and React architecture">
      <rect x="8" y="8" width="364" height="124" fill="#1B1A2C" stroke="#9B9BCB" strokeOpacity="0.3" />
      <rect x="22" y="28" width="102" height="84" fill="#2F2E48" stroke="#E5A66A" />
      <text x="32" y="56" fill="#E5A66A" fontSize="10" fontFamily="JetBrains Mono, monospace">React.js UI</text>
      <text x="32" y="76" fill="#F0E8D8" fontSize="9.5">Catalog &amp; Cart</text>

      <rect x="139" y="28" width="102" height="84" fill="#2F2E48" stroke="#9B9BCB" />
      <text x="149" y="56" fill="#9B9BCB" fontSize="10" fontFamily="JetBrains Mono, monospace">Spring Boot</text>
      <text x="149" y="76" fill="#F0E8D8" fontSize="9.5">REST APIs</text>

      <rect x="256" y="28" width="102" height="84" fill="#25243A" stroke="#E5A66A" />
      <text x="266" y="56" fill="#E5A66A" fontSize="10" fontFamily="JetBrains Mono, monospace">MySQL + JDBC</text>
      <text x="266" y="76" fill="#F0E8D8" fontSize="9.5">Orders &amp; Users</text>
    </svg>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState({});

  const toggleCaseStudy = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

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
            <span className="section-kicker">Java Full Stack &amp; Backend Archive</span>
            <h2 className="section-title">Selected Engineering Projects</h2>
          </div>
        </motion.div>

        <div className="projects-archive">
          {featured.map((project, idx) => {
            const isCream = idx % 2 === 1;
            const isOpen = Boolean(expanded[project.id]);
            return (
              <motion.article
                key={project.id}
                className={`featured-project ${isCream ? "cream-variant" : ""}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65, ease }}
              >
                <div>
                  <span className="project-kicker">
                    {project.number} • {project.category} • {project.year}
                  </span>
                  <h3 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", marginBottom: "14px" }}>
                    {project.title}
                  </h3>
                  <p style={{ opacity: 0.88, marginBottom: "16px" }}>{project.summary}</p>

                  <div className="project-tech-row">
                    {project.technologies.map((tech) => (
                      <span className="tech-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "22px" }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isCream ? "btn-plum" : "btn-apricot"}`}
                      onClick={() => toggleCaseStudy(project.id)}
                      aria-expanded={isOpen}
                    >
                      <span>{isOpen ? "Hide Case Study" : "Read Case Study"}</span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm ${isCream ? "btn-outline-dark" : "btn-outline-light"}`}
                      >
                        <span>Repository</span>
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
                          <strong className="mono" style={{ fontSize: "0.78rem" }}>PROBLEM STATEMENT:</strong>
                          <p>{project.problem}</p>
                        </div>
                        <div>
                          <strong className="mono" style={{ fontSize: "0.78rem" }}>KEY FEATURES:</strong>
                          <ul className="clean-bullets" style={{ marginTop: "6px" }}>
                            {project.features.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="mono" style={{ fontSize: "0.78rem" }}>MY CONTRIBUTION:</strong>
                          <p>{project.contribution}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.div
                  className="project-diagram-box"
                  initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.6 }}
                  whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, delay: 0.15, ease }}
                >
                  <ProjectDiagram id={project.id} />
                </motion.div>
              </motion.article>
            );
          })}

          <div className="project-grid-secondary">
            {secondary.map((project, idx) => {
              const isOpen = Boolean(expanded[project.id]);
              return (
                <motion.article
                  className="project-row-card"
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease }}
                >
                  <div>
                    <motion.div
                      className="project-diagram-box"
                      style={{ marginBottom: "18px", padding: "12px" }}
                      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.7, ease }}
                    >
                      <ProjectDiagram id={project.id} />
                    </motion.div>
                    <span className="project-kicker">
                      {project.number} • {project.category} • {project.year}
                    </span>
                    <h3 style={{ fontSize: "1.32rem", marginBottom: "10px" }}>{project.title}</h3>
                    <p style={{ fontSize: "0.94rem", color: "rgba(240, 232, 216, 0.84)" }}>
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
                        <span>{isOpen ? "Hide Details" : "Case Study"}</span>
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
                            <strong className="mono" style={{ fontSize: "0.75rem" }}>PROBLEM:</strong>
                            <p>{project.problem}</p>
                          </div>
                          <div>
                            <strong className="mono" style={{ fontSize: "0.75rem" }}>FEATURES:</strong>
                            <ul className="clean-bullets" style={{ marginTop: "6px" }}>
                              {project.features.map((f, i) => (
                                <li key={i}>{f}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <strong className="mono" style={{ fontSize: "0.75rem" }}>CONTRIBUTION:</strong>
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
        </div>

        {/* Dedicated GitHub Repositories Showcase */}
        <motion.div
          style={{ marginTop: "56px", padding: "32px", backgroundColor: "var(--plum-deep)", color: "var(--cream)", border: "1px solid var(--rule-light)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6, ease }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <GitBranch size={18} style={{ color: "var(--apricot)" }} />
              <span className="mono" style={{ fontSize: "0.86rem", color: "var(--apricot)" }}>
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
              <span>View GitHub Profile</span>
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
                transition={{ duration: 0.45, delay: i * 0.08, ease }}
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.74rem", color: "var(--lavender)", marginBottom: "6px" }}>
                    {repo.stack}
                  </div>
                  <h4 style={{ fontSize: "1.12rem", color: "var(--cream)", marginBottom: "8px" }}>
                    {repo.name}
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "rgba(240, 232, 216, 0.78)" }}>
                    {repo.description}
                  </p>
                </div>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--apricot)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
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
