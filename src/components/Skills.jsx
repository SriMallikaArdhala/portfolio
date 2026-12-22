import { Cloud, Code2, Database, Layout, Server } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = {
  Programming: Code2,
  Backend: Server,
  Frontend: Layout,
  Database: Database,
  "Tools & Cloud": Cloud,
};

export default function Skills() {
  return (
    <section className="section reveal" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">02 / Technical Skills</span>
          <h2 className="section-title">
            Tools &amp; <span className="highlight-lime">Technologies</span> I Build With
          </h2>
        </div>

        <div className="skills-bento">
          {skillCategories.map((group) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <div className={`skill-card ${group.accent}`} key={group.category}>
                <div className="skill-card-top">
                  <h3>{group.category}</h3>
                  <div className="skill-icon">
                    <Icon size={19} />
                  </div>
                </div>
                <div className="skill-tags">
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
