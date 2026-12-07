import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section fade-section" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">04. Training</span>
          <h2 className="section-title">Practical Experience</h2>
        </div>

        <div style={{ display: "grid", gap: "20px" }}>
          {experience.map((item) => (
            <div className="card timeline-card" key={item.company}>
              <div className="timeline-head">
                <div>
                  <span className="timeline-badge">{item.type}</span>
                  <h3 style={{ marginTop: "10px", fontSize: "1.22rem" }}>{item.company}</h3>
                  <p style={{ color: "var(--accent-primary)", fontWeight: 500, fontSize: "0.94rem" }}>
                    <Briefcase
                      size={14}
                      style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }}
                    />
                    {item.role}
                  </p>
                </div>
              </div>

              <ul className="project-list" style={{ marginBottom: 0 }}>
                {item.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
