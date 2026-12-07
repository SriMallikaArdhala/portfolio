import { Award } from "lucide-react";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section className="section fade-section" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">06. Credentials</span>
          <h2 className="section-title">Achievements &amp; Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="card cert-card" key={cert.title}>
              <span className="cert-type">
                <Award
                  size={13}
                  style={{ display: "inline", verticalAlign: "middle", marginRight: "5px" }}
                />
                {cert.type}
              </span>
              <h3>{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-desc">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
