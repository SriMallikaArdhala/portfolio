import { motion } from "framer-motion";
import { ArrowUpRight, Award, BookOpen } from "lucide-react";
import { achievements, certifications } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Certifications() {
  const researchPaper = achievements[0];
  const otherAchievements = achievements.slice(1);

  return (
    <>
      <section className="section surface-linen" id="certifications">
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
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                <div>
                  <span
                    className="mono"
                    style={{
                      fontSize: "0.74rem",
                      color: "var(--terracotta)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Award size={13} />
                    <span>{cert.badge}</span>
                  </span>
                  <h3 style={{ fontSize: "1.18rem", marginTop: "8px" }}>{cert.title}</h3>
                  <p style={{ fontSize: "0.92rem", color: "rgba(37,43,40,0.8)", marginTop: "4px" }}>
                    {cert.issuer}
                  </p>
                </div>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--pine)" }}>
                  {cert.year}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-white" id="achievements">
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
              <span className="section-kicker">Research &amp; Distinctions</span>
              <h2 className="section-title">Achievements &amp; Research</h2>
            </div>
          </motion.div>

          <motion.article
            className="research-feature"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <BookOpen size={16} style={{ color: "var(--sage)" }} />
              <span className="mono" style={{ fontSize: "0.78rem", color: "var(--sage)", textTransform: "uppercase" }}>
                Featured Scopus-Indexed Research Publication
              </span>
            </div>
            <h3 style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)", color: "var(--warm-white)", marginBottom: "12px" }}>
              {researchPaper.title}
            </h3>
            <p style={{ color: "var(--mist)", maxWidth: "70ch", marginBottom: "18px" }}>
              {researchPaper.detail}
            </p>
            <a
              href={researchPaper.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-terracotta btn-sm"
            >
              <span>{researchPaper.linkLabel}</span>
              <ArrowUpRight size={15} />
            </a>
          </motion.article>

          <div className="ach-grid">
            {otherAchievements.map((ach, idx) => (
              <motion.article
                className="ach-card"
                key={ach.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.09, ease }}
              >
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--terracotta)" }}>
                  {ach.index}
                </span>
                <h3 style={{ fontSize: "1.15rem", margin: "8px 0" }}>{ach.title}</h3>
                <p style={{ fontSize: "0.93rem", color: "rgba(37,43,40,0.84)" }}>{ach.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
