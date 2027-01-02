import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements, certifications } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Certifications() {
  return (
    <section className="section section-alt" id="achievements">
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
            <span className="section-kicker">Credentials &amp; Distinctions</span>
            <h2 className="section-title">Certifications &amp; Achievements</h2>
          </div>
        </motion.div>

        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <motion.article
              className="cert-card"
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease }}
            >
              <div>
                <span
                  className="mono"
                  style={{
                    fontSize: "0.74rem",
                    color: "var(--teal)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontWeight: 600,
                  }}
                >
                  <Award size={14} />
                  <span>{cert.badge}</span>
                </span>
                <h3 style={{ fontSize: "1.14rem", marginTop: "8px" }}>{cert.title}</h3>
                <p style={{ fontSize: "0.92rem", color: "var(--muted)", marginTop: "4px" }}>
                  {cert.issuer}
                </p>
              </div>
              <span className="mono" style={{ fontSize: "0.78rem", color: "var(--teal)", fontWeight: 600 }}>
                {cert.year}
              </span>
            </motion.article>
          ))}
        </div>

        <div className="ach-grid">
          {achievements.map((ach, idx) => (
            <motion.article
              className="ach-card"
              key={ach.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease }}
            >
              <span className="mono" style={{ fontSize: "0.78rem", color: "var(--teal)", fontWeight: 600 }}>
                {ach.index}
              </span>
              <h3 style={{ fontSize: "1.12rem", margin: "8px 0" }}>{ach.title}</h3>
              <p style={{ fontSize: "0.92rem", color: "var(--muted)" }}>{ach.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
