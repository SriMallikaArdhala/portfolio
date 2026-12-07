import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section className="section section-secondary fade-section" id="education">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">05. Academic</span>
          <h2 className="section-title">Education</h2>
        </div>

        {education.map((edu) => (
          <div className="card timeline-card" key={edu.degree}>
            <div className="timeline-head">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <GraduationCap size={19} style={{ color: "var(--accent-primary)" }} />
                  <span className="timeline-badge">{edu.duration}</span>
                </div>
                <h3 style={{ fontSize: "1.25rem" }}>{edu.degree}</h3>
                <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>{edu.branch}</p>
              </div>
              <span className="edu-gpa-pill">CGPA: {edu.cgpa}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
