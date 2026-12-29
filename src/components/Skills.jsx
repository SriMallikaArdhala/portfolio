import { motion } from "framer-motion";
import { skillGroups } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

export default function Skills() {
  return (
    <section className="section surface-pine" id="skills">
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
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease }}
            >
              <div className="skill-cluster-head">
                <span className="skill-cluster-idx">{group.index}</span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
