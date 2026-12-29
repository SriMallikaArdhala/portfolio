import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { internships } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section surface-plum" id="experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="section-index">03</span>
          <div>
            <span className="section-kicker">Training &amp; Internships</span>
            <h2 className="section-title">Experience &amp; Training</h2>
          </div>
        </motion.div>

        <div ref={timelineRef} className="timeline-shell">
          <div className="timeline-spine-bg" aria-hidden="true">
            <motion.div className="timeline-spine-fill" style={{ scaleY: spineScale }} />
          </div>

          {internships.map((item, idx) => (
            <motion.article
              className="exp-entry"
              key={item.role}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="exp-meta">
                <div className="exp-year">{item.period}</div>
                <span className="exp-grade">{item.grade}</span>
              </div>

              <div>
                <h3 style={{ fontSize: "1.45rem" }}>{item.role}</h3>
                <p className="exp-org">{item.organization}</p>
                <ul className="clean-bullets">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
