import { motion } from "framer-motion";
import { skillGroups } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

const progressLevels = {
  "01": 90,
  "02": 85,
  "03": 80,
  "04": 76,
  "05": 86,
  "06": 84,
};

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-index">02</span>
          <div>
            <span className="section-kicker">Technical Capabilities</span>
            <h2 className="section-title">Tech Stack Progress</h2>
          </div>
        </motion.div>

        <div className="skills-progress-grid">
          {skillGroups.map((group, idx) => {
            const pct = progressLevels[group.index] || 80;
            return (
              <motion.article
                className="skill-progress-card"
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease }}
              >
                <div className="skill-progress-top">
                  <span className="skill-progress-name">{group.category}</span>
                  <span className="skill-progress-tag">{group.tag}</span>
                </div>

                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${group.category} progress`}
                >
                  <motion.div
                    className="progress-fill"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.1 + idx * 0.06, ease }}
                  />
                </div>

                <div className="skill-sub-pills">
                  {group.items.map((item) => (
                    <span className="skill-sub-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
