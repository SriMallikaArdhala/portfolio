import { motion } from "framer-motion";
import { internships } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Experience() {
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
          <span className="section-kicker">Training &amp; Internships</span>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="slope-timeline">
          {/* Slanted / Zigzag Sloped Graph Line connecting alternating nodes */}
          <svg
            className="slope-svg-track"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M 52 10 L 48 36 L 52 64 L 48 90"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="0.6"
              strokeDasharray="1.8 1.4"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 0.85 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.2, ease }}
            />
          </svg>

          {internships.map((item, idx) => {
            const onRight = idx % 2 === 0; // 1st Right, 2nd Left, 3rd Right, 4th Left
            const cardEl = (
              <motion.article
                className="slope-card"
                initial={{ opacity: 0, x: onRight ? 26 : -26 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                <div className="slope-card-head">
                  <span className="slope-period">{item.period}</span>
                  <span className="slope-badge">{item.grade}</span>
                </div>
                <h3 style={{ fontSize: "1.22rem", marginBottom: "4px" }}>{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>
                <ul className="clean-bullets">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </motion.article>
            );

            return (
              <div className="slope-row" key={`${item.role}-${item.period}`}>
                {onRight ? <div className="slope-spacer" /> : cardEl}

                <div className="slope-node-col" aria-hidden="true">
                  <motion.span
                    className="slope-dot"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08, ease }}
                  />
                </div>

                {onRight ? cardEl : <div className="slope-spacer" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
