import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section className="section section-alt reveal" id="education">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">05 / Education</span>
          <h2 className="section-title">
            Academic <span className="accent-text">Education</span>
          </h2>
        </div>

        {education.map((edu) => (
          <div className="card" key={edu.degree} style={{ borderLeft: "3px solid var(--secondary)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <GraduationCap size={19} style={{ color: "var(--secondary)" }} />
                  <span className="mono" style={{ fontSize: "0.82rem", color: "var(--secondary)" }}>
                    {edu.duration}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.3rem" }}>{edu.degree}</h3>
                <p style={{ color: "var(--muted)", marginTop: "4px" }}>{edu.branch}</p>
              </div>

              <span
                className="mono"
                style={{
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "rgba(16, 185, 129, 0.14)",
                  color: "var(--success)",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                }}
              >
                CGPA: {edu.cgpa}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
