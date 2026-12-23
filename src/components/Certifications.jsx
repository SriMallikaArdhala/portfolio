import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section className="section reveal" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">06 / Certifications</span>
          <h2 className="section-title">
            Certifications &amp; <span className="accent-text">Achievements</span>
          </h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="card cert-card" key={cert.title}>
              <div>
                <span className="mono" style={{ fontSize: "0.75rem", color: "var(--secondary)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Award size={14} />
                  <span>{cert.type}</span>
                </span>
                <h3 style={{ fontSize: "1.14rem", marginTop: "10px" }}>{cert.title}</h3>
                <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: "0.9rem", marginTop: "4px" }}>
                  {cert.issuer}
                </p>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "8px" }}>
                  {cert.description}
                </p>
              </div>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ alignSelf: "flex-start" }}
                >
                  <span>View Certificate</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
