import { aboutContent } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section surface-white reveal" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01</span>
          <div>
            <span className="section-kicker">Field Notes &amp; Philosophy</span>
            <h2 className="section-title">About Me</h2>
          </div>
        </div>

        <div className="about-layout">
          <div className="about-prose">
            {aboutContent.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <aside className="about-ledger" aria-label="Academic and engineering summary">
            {aboutContent.notes.map((note) => (
              <div className="ledger-row" key={note.label}>
                <div className="ledger-label">{note.label}</div>
                <p style={{ fontSize: "0.95rem" }}>{note.value}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
