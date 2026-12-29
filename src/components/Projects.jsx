import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch } from "lucide-react";
import { additionalRepositories, projects } from "../data/portfolioData";

function ProjectDiagram({ id }) {
  if (id === "blockchain-smart-nft") {
    return (
      <svg viewBox="0 0 460 240" width="100%" role="img" aria-label="Lightweight Blockchain and Smart NFT security architecture diagram">
        <rect x="10" y="10" width="440" height="220" fill="#182522" stroke="#B9C58A" strokeOpacity="0.35" />
        <rect x="24" y="34" width="118" height="72" fill="#252B28" stroke="#D16B4D" />
        <text x="36" y="60" fill="#F7F5EF" fontSize="11" fontFamily="JetBrains Mono, monospace">IoT Traffic</text>
        <text x="36" y="80" fill="#B9C58A" fontSize="10">Network Nodes</text>

        <line x1="142" y1="70" x2="172" y2="70" stroke="#D16B4D" strokeWidth="1.5" />
        <rect x="172" y="34" width="122" height="72" fill="#252B28" stroke="#B9C58A" />
        <text x="184" y="60" fill="#F7F5EF" fontSize="11" fontFamily="JetBrains Mono, monospace">Cryptography</text>
        <text x="184" y="80" fill="#B9C58A" fontSize="10">Encryption &amp; Sign</text>

        <line x1="294" y1="70" x2="322" y2="70" stroke="#D16B4D" strokeWidth="1.5" />
        <rect x="322" y="34" width="114" height="72" fill="#252B28" stroke="#D16B4D" />
        <text x="332" y="60" fill="#F7F5EF" fontSize="11" fontFamily="JetBrains Mono, monospace">Smart NFT</text>
        <text x="332" y="80" fill="#B9C58A" fontSize="10">Node Identity</text>

        <rect x="24" y="136" width="412" height="72" fill="#121C1A" stroke="#B9C58A" strokeOpacity="0.5" />
        <text x="38" y="164" fill="#D16B4D" fontSize="11" fontFamily="JetBrains Mono, monospace">
          LIGHTWEIGHT BLOCKCHAIN LEDGER
        </text>
        <text x="38" y="186" fill="#D6E5DE" fontSize="10.5">
          Tamper-Resistant Verification • Access Control • ICACTEA 2026 Scopus Publication
        </text>
      </svg>
    );
  }

  if (id === "vendorguard") {
    return (
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="VendorGuard contract lifecycle workflow diagram">
        <rect x="10" y="10" width="440" height="200" fill="#F7F5EF" stroke="#252B28" strokeOpacity="0.2" />
        <rect x="24" y="34" width="92" height="68" fill="#E8E5DC" stroke="#182522" />
        <text x="34" y="62" fill="#182522" fontSize="10.5" fontFamily="JetBrains Mono, monospace">01. Onboard</text>
        <text x="34" y="80" fill="#252B28" fontSize="9.5">Vendor KYC</text>

        <rect x="132" y="34" width="92" height="68" fill="#E8E5DC" stroke="#182522" />
        <text x="142" y="62" fill="#182522" fontSize="10.5" fontFamily="JetBrains Mono, monospace">02. Create</text>
        <text x="142" y="80" fill="#252B28" fontSize="9.5">Versions &amp; Docs</text>

        <rect x="240" y="34" width="92" height="68" fill="#D6E5DE" stroke="#182522" />
        <text x="250" y="62" fill="#182522" fontSize="10.5" fontFamily="JetBrains Mono, monospace">03. Track</text>
        <text x="250" y="80" fill="#252B28" fontSize="9.5">Admin / Vendor</text>

        <rect x="348" y="34" width="88" height="68" fill="#182522" stroke="#D16B4D" />
        <text x="358" y="62" fill="#F7F5EF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">04. Alert</text>
        <text x="358" y="80" fill="#D16B4D" fontSize="9.5">Expiry Notice</text>

        <rect x="24" y="124" width="412" height="64" fill="#182522" />
        <text x="38" y="152" fill="#B9C58A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          SPRING BOOT REST APIs + NORMALIZED MYSQL SCHEMA
        </text>
        <text x="38" y="172" fill="#F7F5EF" fontSize="10">
          Role-Based Dashboards • Contract Lifecycle Persistence
        </text>
      </svg>
    );
  }

  if (id === "blood-parameter-analysis") {
    return (
      <svg viewBox="0 0 380 150" width="100%" role="img" aria-label="Blood parameter analysis ML pipeline diagram">
        <rect x="8" y="8" width="364" height="134" fill="#E8E5DC" stroke="#252B28" strokeOpacity="0.2" />
        <rect x="22" y="30" width="100" height="90" fill="#F7F5EF" stroke="#182522" />
        <text x="32" y="58" fill="#182522" fontSize="10" fontFamily="JetBrains Mono, monospace">Blood Report</text>
        <text x="32" y="78" fill="#252B28" fontSize="9.5">Parameters</text>
        <text x="32" y="96" fill="#D16B4D" fontSize="9">Pandas / NumPy</text>

        <rect x="140" y="30" width="100" height="90" fill="#182522" />
        <text x="150" y="58" fill="#B9C58A" fontSize="10" fontFamily="JetBrains Mono, monospace">ML Classifier</text>
        <text x="150" y="78" fill="#F7F5EF" fontSize="9.5">Preprocessing &amp;</text>
        <text x="150" y="96" fill="#F7F5EF" fontSize="9.5">Model Training</text>

        <rect x="258" y="30" width="100" height="90" fill="#D6E5DE" stroke="#182522" />
        <text x="268" y="58" fill="#182522" fontSize="10" fontFamily="JetBrains Mono, monospace">MySQL Store</text>
        <text x="268" y="78" fill="#252B28" fontSize="9.5">Patient Data</text>
        <text x="268" y="96" fill="#252B28" fontSize="9.5">&amp; Retrieval</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 140" width="100%" role="img" aria-label={`${id} architecture diagram`}>
      <rect x="8" y="8" width="364" height="124" fill="#E8E5DC" stroke="#252B28" strokeOpacity="0.2" />
      <rect x="24" y="28" width="102" height="84" fill="#F7F5EF" stroke="#182522" />
      <text x="34" y="58" fill="#182522" fontSize="10" fontFamily="JetBrains Mono, monospace">Client UI</text>
      <text x="34" y="78" fill="#252B28" fontSize="9.5">Role Views</text>

      <rect x="140" y="28" width="102" height="84" fill="#182522" />
      <text x="150" y="58" fill="#B9C58A" fontSize="10" fontFamily="JetBrains Mono, monospace">Java Layer</text>
      <text x="150" y="78" fill="#F7F5EF" fontSize="9.5">Business Logic</text>

      <rect x="256" y="28" width="100" height="84" fill="#D6E5DE" stroke="#182522" />
      <text x="266" y="58" fill="#182522" fontSize="10" fontFamily="JetBrains Mono, monospace">MySQL DB</text>
      <text x="266" y="78" fill="#252B28" fontSize="9.5">Transactions</text>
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
    <section className="section surface-mist reveal" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04</span>
          <div>
            <span className="section-kicker">Case-Study Archive</span>
            <h2 className="section-title">Selected Projects &amp; Research</h2>
          </div>
        </div>

        <div className="projects-archive">
          {featured.map((project, idx) => {
            const isLight = idx % 2 === 1;
            const isOpen = Boolean(expanded[project.id]);
            return (
              <article
                key={project.id}
                className={`featured-project ${isLight ? "light-variant" : ""}`}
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
                      className={`btn btn-sm ${isLight ? "btn-pine" : "btn-terracotta"}`}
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
                        className={`btn btn-sm ${isLight ? "btn-outline-dark" : "btn-outline-light"}`}
                      >
                        <span>Repository</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>

                  {isOpen && (
                    <div className="case-study-drawer">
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
                    </div>
                  )}
                </div>

                <div className="project-diagram-box">
                  <ProjectDiagram id={project.id} />
                </div>
              </article>
            );
          })}

          <div className="project-grid-secondary">
            {secondary.map((project) => {
              const isOpen = Boolean(expanded[project.id]);
              return (
                <article className="project-row-card" key={project.id}>
                  <div>
                    <div className="project-diagram-box" style={{ marginBottom: "18px", padding: "12px" }}>
                      <ProjectDiagram id={project.id} />
                    </div>
                    <span className="project-kicker">
                      {project.number} • {project.category} • {project.year}
                    </span>
                    <h3 style={{ fontSize: "1.32rem", marginBottom: "10px" }}>{project.title}</h3>
                    <p style={{ fontSize: "0.94rem", color: "rgba(37,43,40,0.85)" }}>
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
                        className="btn btn-pine btn-sm"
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
                          className="btn btn-outline-dark btn-sm"
                        >
                          <span>Source Repo</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>

                    {isOpen && (
                      <div className="case-study-drawer">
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
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="repo-strip">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <GitBranch size={18} style={{ color: "var(--pine)" }} />
            <span className="mono" style={{ fontSize: "0.82rem", fontWeight: 500 }}>
              Additional GitHub Repositories:
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {additionalRepositories.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
              >
                <span>{repo.name}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
