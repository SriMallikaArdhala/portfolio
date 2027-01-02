import { motion } from "framer-motion";
import { educationList } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Education() {
  return (
    <section className="section surface-warm" id="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-index">05</span>
          <div>
            <span className="section-kicker">Academic Record</span>
            <h2 className="section-title">Education</h2>
          </div>
        </motion.div>

        <div className="edu-timeline">
          {educationList.map((edu, idx) => (
            <motion.div
              className="edu-row"
              key={edu.degree}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease }}
            >
              <span className="mono" style={{ fontSize: "0.85rem", color: "var(--terracotta)", fontWeight: 600 }}>
                {edu.period}
              </span>
              <div>
                <h3 style={{ fontSize: "1.18rem" }}>{edu.degree}</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>{edu.institution}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="edu-score-badge">{edu.score}</div>
                {edu.note && (
                  <div className="mono" style={{ fontSize: "0.75rem", color: "var(--teal)", marginTop: "6px" }}>
                    {edu.note}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
