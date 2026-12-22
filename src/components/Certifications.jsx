import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section className="section section-alt reveal" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">05 / Credentials</span>
          <h2 className="section-title">
            Certifications &amp; <span className="highlight-yellow">Achievements</span>
          </h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card" key={cert.title}>
              <div>
                <span className="cert-type">
                  <Award size={14} />
                  <span>{cert.type}</span>
                </span>
                <h3 style={{ marginTop: "10px", fontSize: "1.15rem" }}>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-desc">{cert.description}</p>
              </div>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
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
