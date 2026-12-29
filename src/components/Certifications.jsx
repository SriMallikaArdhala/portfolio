import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements, certifications } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Certifications() {
  return (
    <>
      <section className="section surface-deep" id="certifications">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="section-index">06</span>
            <div>
              <span className="section-kicker">Verified Credentials</span>
              <h2 className="section-title">Certifications</h2>
            </div>
          </motion.div>

          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <motion.article
                className="cert-item"
                key={cert.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.015 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease }}
              >
                <div>
                  <span
                    className="mono"
                    style={{
                      fontSize: "0.74rem",
                      color: "var(--apricot)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Award size={13} />
                    <span>{cert.badge}</span>
                  </span>
                  <h3 style={{ fontSize: "1.18rem", marginTop: "8px", color: "var(--cream)" }}>
                    {cert.title}
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--lavender)", marginTop: "4px" }}>
                    {cert.issuer}
                  </p>
                </div>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--apricot)" }}>
                  {cert.year}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-cream" id="achievements">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="section-index">07</span>
            <div>
              <span className="section-kicker">Recognition &amp; Leadership</span>
              <h2 className="section-title">Achievements</h2>
            </div>
          </motion.div>

          <div className="ach-grid">
            {achievements.map((ach, idx) => (
              <motion.article
                className="ach-card"
                key={ach.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.015 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease }}
              >
                <span className="mono" style={{ fontSize: "0.78rem", color: "#8c5223" }}>
                  {ach.index}
                </span>
                <h3 style={{ fontSize: "1.15rem", margin: "8px 0" }}>{ach.title}</h3>
                <p style={{ fontSize: "0.93rem", color: "rgba(37, 36, 58, 0.84)" }}>{ach.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
