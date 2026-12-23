import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section reveal" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">04 / Experience &amp; Training</span>
          <h2 className="section-title">
            Practical <span className="accent-text">Experience</span>
          </h2>
        </div>

        <div className="timeline-box">
          <span className="timeline-dot" aria-hidden="true" />
          {experience.map((item) => (
            <article className="card" key={item.company}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
                <div>
                  <span className="mono" style={{ fontSize: "0.78rem", color: "var(--success)" }}>
                    {item.type}
                  </span>
                  <h3 style={{ fontSize: "1.28rem", marginTop: "4px" }}>{item.company}</h3>
                  <p style={{ color: "var(--primary)", fontSize: "0.94rem", fontWeight: 500, marginTop: "2px" }}>
                    <Briefcase size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                    {item.role}
                  </p>
                </div>
              </div>

              <ul className="bullet-list">
                {item.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
