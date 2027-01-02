import { motion } from "framer-motion";
import { Cloud, Code2, Database, GitBranch, Layers, Server } from "lucide-react";
import { internships } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1];

const stackCallouts = [
  [
    { label: "Core Java", Icon: Code2 },
    { label: "Spring Boot", Icon: Server },
    { label: "React.js", Icon: Layers },
    { label: "MySQL", Icon: Database },
  ],
  [
    { label: "PayPal API", Icon: Server },
    { label: "Microservices", Icon: Layers },
    { label: "REST APIs", Icon: Code2 },
    { label: "MySQL", Icon: Database },
  ],
  [
    { label: "AWS S3", Icon: Cloud },
    { label: "AWS EC2", Icon: Server },
    { label: "Data Pipelines", Icon: Database },
  ],
  [
    { label: "Spring Boot", Icon: Server },
    { label: "JDBC", Icon: Database },
    { label: "JSP & MVC", Icon: GitBranch },
  ],
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-kicker">Training &amp; Internships</span>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="slope-timeline">
          <svg
            className="slope-svg-track"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.line
              x1="50"
              y1="6"
              x2="50"
              y2="94"
              stroke="var(--teal)"
              strokeWidth="0.65"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 0.85 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.1, ease }}
            />
          </svg>

          {internships.map((item, idx) => {
            const onRight = idx % 2 === 0;
            const callouts = stackCallouts[idx] || [];

            const cardEl = (
              <motion.article
                className="slope-card"
                initial={{ opacity: 0, x: onRight ? 26 : -26 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                <div className="slope-card-head">
                  <span className="slope-period">{item.period}</span>
                  <span className="slope-badge">{item.grade}</span>
                </div>
                <h3 style={{ fontSize: "1.22rem", marginBottom: "4px" }}>{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>
                <ul className="clean-bullets">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </motion.article>
            );

            const techSpacer = (
              <motion.div
                className="slope-spacer slope-tech-callout"
                initial={{ opacity: 0, x: onRight ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
                aria-hidden="true"
              >
                {callouts.map(({ label, Icon }) => (
                  <span className="slope-tech-pill" key={label}>
                    <Icon size={14} />
                    <span>{label}</span>
                  </span>
                ))}
              </motion.div>
            );

            return (
              <div className="slope-row" key={`${item.role}-${item.period}`}>
                {onRight ? techSpacer : cardEl}

                <div className="slope-node-col" aria-hidden="true">
                  <motion.span
                    className="slope-dot"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08, ease }}
                  />
                </div>

                {onRight ? cardEl : techSpacer}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
