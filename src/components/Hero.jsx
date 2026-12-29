import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-kicker hero-stagger">
              HELLO, I&apos;M {personalInfo.name.toUpperCase()}
            </p>

            <h1 className="hero-title hero-stagger hs-2">
              Building <em>Reliable</em> Software.
              <br />
              Solving Real Problems.
              <br />
              Learning Every Day.
            </h1>

            <p className="hero-role hero-stagger hs-3">{personalInfo.role}</p>

            <p className="hero-desc hero-stagger hs-4">
              I am a Java Full Stack Developer and 2026 B.Tech IT graduate passionate about building
              practical web applications, designing backend systems and solving challenging problems
              through code.
            </p>

            <div className="hero-cta hero-stagger hs-5">
              <a href="#projects" className="btn btn-terracotta">
                <span>View My Work</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={personalInfo.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a href="#contact" className="btn btn-outline-dark">
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-meta hero-stagger hs-5">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={14} />
                {personalInfo.location}
              </span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>

            <a href="#about" className="scroll-cue">
              <ArrowDown size={14} />
              <span>Scroll to Engineering Journal</span>
            </a>
          </div>

          <div className="hero-portrait-col hero-stagger hs-3">
            <div className="portrait-frame">
              <img
                src={profileImg}
                alt="Sri Mallika Ardhala — Java Full Stack Developer"
                className="portrait-img"
              />
              <div className="portrait-caption">
                <span>B.TECH IT &apos;26</span>
                <span>CGPA 8.67 / 10</span>
              </div>
            </div>
            <p className="mono" style={{ fontSize: "0.75rem", color: "rgba(37,43,40,0.72)" }}>
              {personalInfo.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
