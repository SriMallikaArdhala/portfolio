import { aboutContent } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section section-alt reveal" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">01 / About Me</span>
          <h2 className="section-title">
            About <span className="accent-text">Me</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="card about-copy">
            {aboutContent.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="about-stats">
            {aboutContent.highlights.map((item) => (
              <div className="stat-box" key={item.label}>
                <div className="stat-val accent-text">{item.value}</div>
                <div className="stat-lbl">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
