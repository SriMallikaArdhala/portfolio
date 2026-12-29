import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { aboutContent } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [-24, 48]);

  return (
    <section ref={sectionRef} className="section surface-cream" id="about">
      <div className="container" style={{ position: "relative" }}>
        <motion.div className="about-watermark" style={{ y: watermarkY }} aria-hidden="true">
          JAVA
        </motion.div>

        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="section-index">01</span>
          <div>
            <span className="section-kicker">Field Notes &amp; Philosophy</span>
            <h2 className="section-title">About Me</h2>
          </div>
        </motion.div>

        <div className="about-layout">
          <div className="about-prose">
            {aboutContent.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease }}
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
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4, x: 3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease }}
              >
                <div className="ledger-label">{note.label}</div>
                <p style={{ fontSize: "0.95rem" }}>{note.value}</p>
              </motion.div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
