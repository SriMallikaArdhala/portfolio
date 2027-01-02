import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { educationList, internships } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const combinedTimeline = [
    ...internships.map((item) => ({
      kind: "Training / Internship",
      period: item.period,
      badge: item.grade,
      title: item.role,
      org: item.organization,
      bullets: item.details,
    })),
    ...educationList.map((edu) => ({
      kind: "Education",
      period: edu.period,
      badge: edu.score,
      title: edu.degree,
      org: edu.institution,
      bullets: edu.note ? [edu.note] : [],
    })),
  ];

  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-index">03</span>
          <div>
            <span className="section-kicker">Chronological Journey</span>
            <h2 className="section-title">Experience &amp; Education Timeline</h2>
          </div>
        </motion.div>

        <div ref={timelineRef} className="timeline-shell">
          <div className="timeline-spine-bg" aria-hidden="true">
            <motion.div className="timeline-spine-fill" style={{ scaleY: spineScale }} />
          </div>

          {combinedTimeline.map((item, idx) => (
            <motion.article
              className="timeline-entry"
              key={`${item.title}-${item.period}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-meta">
                <div className="timeline-period">{item.period}</div>
                <span className="timeline-badge">{item.badge}</span>
              </div>

              <div>
                <span
                  className="mono"
                  style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase" }}
                >
                  {item.kind}
                </span>
                <h3 style={{ fontSize: "1.25rem", marginTop: "3px" }}>{item.title}</h3>
                <p className="timeline-org">{item.org}</p>
                {item.bullets.length > 0 && (
                  <ul className="clean-bullets">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
