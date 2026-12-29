import { motion } from "framer-motion";
import { skillGroups } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Skills() {
  return (
    <section className="section surface-deep" id="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="section-index">02</span>
          <div>
            <span className="section-kicker">Technical Capabilities</span>
            <h2 className="section-title">Skills &amp; Architecture Stack</h2>
          </div>
        </motion.div>

        <div className="skills-matrix">
          {skillGroups.map((group, idx) => (
            <motion.div
              className="skill-cluster"
              key={group.category}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.015 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease }}
            >
              <div className="skill-cluster-head">
                <span className="skill-cluster-idx">{group.index}</span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <motion.span
                    className="skill-tag"
                    key={item}
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
