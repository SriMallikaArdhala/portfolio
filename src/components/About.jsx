import { aboutContent } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section section-alt reveal" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">01 / About Me</span>
          <h2 className="section-title">
            Engineering <span className="highlight-lime">reliability</span> behind every{" "}
            <span className="highlight-yellow">interface</span>
          </h2>
        </div>

        <div className="about-asymmetric">
          <div className="about-story">
            <p className="about-lead">{aboutContent.intro}</p>
            <p>{aboutContent.interests}</p>
            <p>{aboutContent.journey}</p>

            <div className="about-goal-box">
              <span>Career Goal</span>
              <p style={{ color: "var(--text)" }}>{aboutContent.goal}</p>
            </div>
          </div>

          <div className="about-stats-grid">
            {aboutContent.highlights.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-num">
                  {stat.value}
                  <span style={{ fontSize: "1.1rem", opacity: 0.85 }}>{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
