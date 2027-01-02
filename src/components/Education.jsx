import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationList } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Education() {
  const btech = educationList[0];

  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-kicker">Academic Qualification</span>
          <h2 className="section-title">Education</h2>
        </motion.div>

        <motion.article
          className="edu-single-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <GraduationCap size={18} style={{ color: "var(--teal)" }} />
              <span className="mono" style={{ fontSize: "0.82rem", color: "var(--teal)", fontWeight: 600 }}>
                {btech.period}
              </span>
            </div>
            <h3 style={{ fontSize: "1.35rem" }}>{btech.degree}</h3>
            <p style={{ color: "var(--muted)", marginTop: "4px", fontSize: "0.96rem" }}>
              {btech.institution}
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <div className="edu-score-pill">{btech.score}</div>
            {btech.note && (
              <div className="mono" style={{ fontSize: "0.76rem", color: "var(--teal)", marginTop: "8px" }}>
                {btech.note}
              </div>
            )}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
