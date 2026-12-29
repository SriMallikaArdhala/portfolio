import { internships } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section surface-linen reveal" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-index">03</span>
          <div>
            <span className="section-kicker">AICTE Virtual Internships</span>
            <h2 className="section-title">Internship Experience</h2>
          </div>
        </div>

        <div className="timeline-list">
          {internships.map((item) => (
            <article className="exp-entry" key={item.role}>
              <div className="exp-meta">
                <div className="exp-year">{item.period}</div>
                <span className="exp-grade">{item.grade}</span>
              </div>

              <div>
                <h3 style={{ fontSize: "1.45rem" }}>{item.role}</h3>
                <p className="exp-org">{item.organization}</p>
                <ul className="clean-bullets">
                  {item.details.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
