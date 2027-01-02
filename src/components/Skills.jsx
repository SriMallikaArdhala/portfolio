import { motion } from "framer-motion";
import { TechLogo } from "./FloatingTechIcons";

const ease = [0.22, 1, 0.36, 1];

const recruiterSkills = [
  {
    name: "Core Java & OOP / Collections",
    icon: "java",
    pct: 90,
    sub: ["Core Java", "OOP", "Collections", "Exception Handling", "DSA"],
  },
  {
    name: "Spring Boot & REST APIs",
    icon: "spring",
    pct: 88,
    sub: ["Spring Boot", "RESTful Services", "MVC", "Spring JDBC", "Maven"],
  },
  {
    name: "MySQL & Relational Databases",
    icon: "mysql",
    pct: 86,
    sub: ["MySQL", "SQL Queries", "Joins", "Stored Procedures", "Schema Design"],
  },
  {
    name: "Hibernate, JDBC, Servlets & JSP",
    icon: "java",
    pct: 84,
    sub: ["Hibernate", "JDBC", "Servlets", "JSP"],
  },
  {
    name: "Microservices & API Integration",
    icon: "spring",
    pct: 82,
    sub: ["Microservices", "PayPal API", "Postman", "API Debugging"],
  },
  {
    name: "React.js, JavaScript, HTML & CSS",
    icon: "react",
    pct: 80,
    sub: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    name: "Git, GitHub, IntelliJ & Eclipse",
    icon: "git",
    pct: 85,
    sub: ["Git", "GitHub", "IntelliJ IDEA", "Eclipse", "Jira"],
  },
  {
    name: "AWS Cloud & Docker Fundamentals",
    icon: "aws",
    pct: 76,
    sub: ["AWS S3", "AWS EC2", "Docker", "SDLC"],
  },
];

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="section-kicker">Hiring-Ready Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
        </motion.div>

        <div className="skills-progress-grid">
          {recruiterSkills.map((skill, idx) => (
            <motion.article
              className="skill-progress-card"
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease }}
            >
              <div className="skill-progress-top">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <TechLogo name={skill.icon} size={20} />
                  <span className="skill-progress-name">{skill.name}</span>
                </span>
                <span className="skill-progress-tag">{skill.pct}%</span>
              </div>

              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={skill.pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} ${skill.pct}%`}
              >
                <motion.div
                  className="progress-fill"
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${skill.pct}%` }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: 0.08 + idx * 0.05, ease }}
                />
              </div>

              <div className="skill-sub-pills">
                {skill.sub.map((item) => (
                  <span className="skill-sub-pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
