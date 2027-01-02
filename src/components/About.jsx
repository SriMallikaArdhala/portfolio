import { motion } from "framer-motion";
import { aboutContent } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-index">01</span>
          <div>
            <span className="section-kicker">Background &amp; Focus</span>
            <h2 className="section-title">About Me</h2>
          </div>
        </motion.div>

        <div className="about-layout">
          <div className="about-prose">
            {aboutContent.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                {text}
              </motion.p>
            ))}
          </div>

          <aside className="about-ledger" aria-label="Academic and engineering summary">
            {aboutContent.notes.map((note, idx) => (
              <motion.div
                className="ledger-row"
                key={note.label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 + idx * 0.08, ease }}
              >
                <div className="ledger-label">{note.label}</div>
                <p style={{ fontSize: "0.94rem", color: "var(--muted)" }}>{note.value}</p>
              </motion.div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
