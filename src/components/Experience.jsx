import { Briefcase, GraduationCap } from "lucide-react";
import { timelineItems } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section reveal" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">04 / Experience &amp; Education</span>
          <h2 className="section-title">
            Training &amp; <span className="highlight-lime">Academic</span> Timeline
          </h2>
        </div>

        <div className="timeline-wrap reveal">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-fill" />
          </div>

          {timelineItems.map((item) => (
            <article className={`timeline-entry ${item.accent}`} key={item.title}>
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-head">
                <div>
                  <span className="timeline-kind">{item.kind}</span>
                  <h3 style={{ marginTop: "10px", fontSize: "1.25rem" }}>{item.title}</h3>
                  <p className="timeline-org">
                    {item.kind === "Education" ? (
                      <GraduationCap
                        size={15}
                        style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }}
                      />
                    ) : (
                      <Briefcase
                        size={15}
                        style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }}
                      />
                    )}
                    {item.organization}
                  </p>
                </div>
                <span className="mono" style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                  {item.period}
                </span>
              </div>

              <ul className="timeline-list">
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
