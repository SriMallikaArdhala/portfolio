import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const lines = [
  "I am a 2026 B.Tech IT graduate (8.67/10 CGPA, no backlogs) focused on Java Full Stack and Backend development.",
  "I know Core Java, Spring Boot, Servlets, JSP, JDBC, Hibernate, REST APIs, Microservices, MySQL, and React.js.",
  "At HulkHire Tech (Aug–Sep 2026), I built backend payment integration services with Spring Boot, PayPal APIs, and MySQL.",
  "Currently training at Codegnan IT Solutions, I write clean, testable code, debug APIs methodically, and follow MVC and Git workflows.",
  "If hired, I bring strong Java fundamentals, fast learning on real production tasks, and dependable ownership from day one.",
];

export default function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-kicker">Why Hire Me</span>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <motion.div
          className="about-prose"
          style={{ maxWidth: "820px" }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease }}
        >
          {lines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
