import { motion } from "framer-motion";
import { educationList } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Education() {
  return (
    <section className="section surface-white" id="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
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
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease }}
            >
              <span className="mono" style={{ fontSize: "0.85rem", color: "var(--terracotta)" }}>
                {edu.period}
              </span>
              <div>
                <h3 style={{ fontSize: "1.22rem" }}>{edu.degree}</h3>
                <p style={{ color: "rgba(37,43,40,0.78)", fontSize: "0.95rem" }}>
                  {edu.institution}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="mono" style={{ fontWeight: 600, fontSize: "0.92rem" }}>
                  {edu.score}
                </div>
                {edu.note && (
                  <div className="mono" style={{ fontSize: "0.76rem", color: "var(--pine)" }}>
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
