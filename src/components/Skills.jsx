import { BookOpen, Code2, Cpu, Database, Layout, Wrench } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  code: Code2,
  cpu: Cpu,
  layout: Layout,
  database: Database,
  wrench: Wrench,
  book: BookOpen,
};

export default function Skills() {
  return (
    <section className="section fade-section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">02. Technical Stack</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <div className="card" key={group.category}>
                <div className="skill-card-head">
                  <div className="skill-icon-box">
                    <Icon size={19} />
                  </div>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span className="pill" key={item}>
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
