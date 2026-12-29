import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section className="section surface-pine reveal" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-index">02</span>
          <div>
            <span className="section-kicker">Technical Capabilities</span>
            <h2 className="section-title">Skills &amp; Architecture Stack</h2>
          </div>
        </div>

        <div className="skills-matrix">
          {skillGroups.map((group) => (
            <div className="skill-cluster" key={group.category}>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
