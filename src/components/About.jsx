import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const pillars = [
  {
    tag: "Backend Focus",
    title: "Java & Spring Boot Architecture",
    body: "Experienced in designing clean MVC layers, RESTful endpoints, Servlets/JSP, Hibernate, and microservices with PayPal API integration during training at HulkHire Tech.",
  },
  {
    tag: "Full Stack & Data",
    title: "MySQL Schemas & React Interfaces",
    body: "Comfortable modeling normalized relational tables, writing SQL joins and stored procedures, and connecting Java backends with responsive React.js UIs.",
  },
  {
    tag: "2026 Graduate",
    title: "Ready for Engineering Teams",
    body: "B.Tech IT from VVIT Guntur (8.67/10 CGPA, zero backlogs), NPTEL Java Elite Top 5% nationally, and actively training in Java Full Stack at Codegnan.",
  },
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
          <span className="section-kicker">Recruiter Overview</span>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="about-pillars-grid">
          {pillars.map((item, idx) => (
            <motion.article
              className="about-pillar-card"
              key={item.tag}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease }}
            >
              <span className="pillar-num">{item.tag}</span>
              <h3 style={{ fontSize: "1.22rem", marginBottom: "10px" }}>{item.title}</h3>
              <p style={{ fontSize: "0.94rem", color: "var(--muted)" }}>{item.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
