import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { educationList, internships } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Experience() {
  const [activeKey, setActiveKey] = useState(null);

  const combinedTimeline = [
    ...internships.map((item, idx) => ({
      key: `int-${idx}`,
      period: item.period,
      heading: item.role,
      org: item.organization,
      badge: item.grade,
      bullets: item.details,
    })),
    ...educationList.map((edu, idx) => ({
      key: `edu-${idx}`,
      period: edu.period,
      heading: edu.degree,
      org: edu.institution,
      badge: edu.score,
      bullets: edu.note ? [edu.note] : [],
    })),
  ];

  return (
    <section className="section section-alt" id="experience">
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
            <span className="section-kicker">Click Any Milestone to View Notes</span>
            <h2 className="section-title">Experience &amp; Education Graph</h2>
          </div>
        </motion.div>

        <div className="graph-timeline-wrap">
          {/* Animated Graphical Wave Line */}
          <svg
            className="graph-svg-line"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M 20 30 Q 140 6, 260 30 T 500 30 T 740 30 T 980 30"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 0.7 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease }}
            />
          </svg>

          <div className="graph-nodes-grid">
            {combinedTimeline.map((item, idx) => {
              const isOpen = activeKey === item.key;
              return (
                <motion.div
                  key={item.key}
                  className={`graph-node-item ${isOpen ? "active" : ""}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease }}
                  onMouseLeave={() => {
                    if (isOpen) setActiveKey(null);
                  }}
                >
                  <button
                    type="button"
                    className="graph-node-btn"
                    onClick={() => setActiveKey(isOpen ? null : item.key)}
                    aria-expanded={isOpen}
                  >
                    <span className="graph-dot" aria-hidden="true" />
                    <span className="graph-period">{item.period}</span>
                    <span className="graph-heading">{item.heading}</span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="sticky-note-popup"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.2, ease }}
                      >
                        <h4>{item.heading}</h4>
                        <div className="sticky-note-org">
                          {item.org} • {item.badge}
                        </div>
                        {item.bullets.length > 0 && (
                          <ul>
                            {item.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
