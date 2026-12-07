import { Award, Database, Layers, Server } from "lucide-react";
import { aboutContent } from "../data/portfolioData";

const iconMap = {
  layers: Layers,
  server: Server,
  database: Database,
};

export default function About() {
  return (
    <section className="section section-secondary fade-section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">01. Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="card about-copy">
            {aboutContent.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            <div className="about-highlight">
              <Award size={17} />
              <span>{aboutContent.highlight}</span>
            </div>
          </div>

          <div className="about-pillars">
            {aboutContent.pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon] || Layers;
              return (
                <div className="card pillar-card" key={pillar.title}>
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
