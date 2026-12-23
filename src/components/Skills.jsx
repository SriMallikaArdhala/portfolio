import { Cloud, Code2, Cpu, Database, Layout } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  Languages: Code2,
  "Backend & AI": Cpu,
  Frontend: Layout,
  Database: Database,
  "Cloud, DevOps & Tools": Cloud,
};

export default function Skills() {
  return (
    <section className="section reveal" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">02 / Technical Skills</span>
          <h2 className="section-title">
            Technical <span className="accent-text">Skills</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group) => {
            const Icon = iconMap[group.category] || Code2;
            return (
              <div className="skill-card" key={group.category}>
                <div className="skill-head">
                  <h3>{group.category}</h3>
                  <div className="skill-icon">
                    <Icon size={19} />
                  </div>
                </div>
                <div className="pill-list">
                  {group.items.map((item) => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
