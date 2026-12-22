import { ArrowUpRight, Terminal } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="hero-orb orb-lime" />
        <div className="hero-orb orb-yellow" />
      </div>

      <div className="container hero-layout">
        <div>
          <div className="status-pill hero-reveal">
            <span className="status-dot" />
            <span>Open to Full Stack Java &amp; Backend Opportunities</span>
          </div>

          <h1 className="hero-title hero-reveal hero-reveal-2">
            Hi, I&apos;m <span className="highlight-lime">Sri Mallika</span>{" "}
            <span className="highlight-yellow">Ardhala</span>
          </h1>

          <p className="hero-role hero-reveal hero-reveal-3">
            <Terminal size={20} />
            <span>{personalInfo.title}</span>
          </p>

          <p className="hero-copy hero-reveal hero-reveal-4">
            I engineer database-driven <span className="highlight-lime">Java &amp; Spring Boot</span>{" "}
            backends, scalable <span className="highlight-yellow">RESTful microservices</span>, and
            clean <span className="highlight-lime">React.js</span> interfaces from Hyderabad, India.
          </p>

          <div className="hero-actions hero-reveal hero-reveal-5">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Let&apos;s Connect</span>
            </a>
          </div>

          <div className="hero-meta-strip hero-reveal hero-reveal-5">
            <span>// Core Java • Spring Boot</span>
            <span>// React.js • MySQL</span>
            <span>// Hyderabad, IN</span>
          </div>
        </div>

        <div className="dev-visual-wrap hero-reveal hero-reveal-3">
          <div className="geo-float geo-1" aria-hidden="true" />
          <div className="geo-float geo-2" aria-hidden="true" />

          <div className="code-console" aria-label="Developer architecture illustration">
            <div className="console-bar">
              <div className="console-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="console-title">DeveloperProfile.java</span>
            </div>

            <div className="console-body">
              <div className="code-line">
                <span className="line-num">1</span>
                <span>
                  <span className="c-ann">@RestController</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">2</span>
                <span>
                  <span className="c-kw">public class</span>{" "}
                  <span className="c-fn">MallikaDev</span> &#123;
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">3</span>
                <span>
                  &nbsp;&nbsp;<span className="c-kw">String</span> role ={" "}
                  <span className="c-str">&quot;Full Stack Java&quot;</span>;
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">4</span>
                <span>
                  &nbsp;&nbsp;<span className="c-kw">String[]</span> stack = &#123;
                  <span className="c-str">&quot;Spring Boot&quot;</span>,{" "}
                  <span className="c-str">&quot;React&quot;</span>,{" "}
                  <span className="c-str">&quot;MySQL&quot;</span>&#125;;
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">5</span>
                <span>
                  &nbsp;&nbsp;<span className="c-kw">boolean</span> readyToBuild ={" "}
                  <span className="c-fn">true</span>;
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">6</span>
                <span>&#125;</span>
              </div>

              <div className="arch-flow">
                <div className="arch-node">
                  <strong>React UI</strong>
                  <span>Frontend</span>
                </div>
                <div className="arch-node yellow">
                  <strong>Spring Boot</strong>
                  <span>REST APIs</span>
                </div>
                <div className="arch-node">
                  <strong>MySQL</strong>
                  <span>Database</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
