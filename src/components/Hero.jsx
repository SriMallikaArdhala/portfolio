import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";

const phrases = [
  "Java & Spring Boot Backend",
  "REST APIs & Microservices",
  "React.js & Modern Web",
  "MySQL, AWS & Docker",
];

export default function Hero({ onNotice }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const delay = deleting
      ? charCount === 0
        ? 300
        : 38
      : charCount === current.length
      ? 1600
      : 65;

    const timer = setTimeout(() => {
      if (deleting) {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setPhraseIndex((i) => (i + 1) % phrases.length);
        }
      } else {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, deleting, phraseIndex]);

  const handleInstagram = (e) => {
    if (!personalInfo.instagramUrl) {
      e.preventDefault();
      onNotice(
        "Instagram profile URL is not configured yet. Set personalInfo.instagramUrl in src/data/portfolioData.js."
      );
    }
  };

  return (
    <section className="hero section" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-glow glow-1" />
        <div className="hero-glow glow-2" />
      </div>

      <div className="container hero-grid">
        <div>
          <p className="hero-greeting hero-reveal">Hello, I&apos;m</p>
          <h1 className="hero-name hero-reveal hero-reveal-2">
            <span className="accent-text">{personalInfo.name}</span>.
          </h1>
          <p className="hero-subtitle hero-reveal hero-reveal-3">{personalInfo.title}</p>

          <p className="hero-typing hero-reveal hero-reveal-3">
            &gt; {phrases[phraseIndex].slice(0, charCount)}
            <span className="cursor">|</span>
          </p>

          <p className="hero-desc hero-reveal hero-reveal-4">{personalInfo.heroIntro}</p>

          <div className="hero-cta hero-reveal hero-reveal-5">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
              <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="btn btn-yellow">
              <span>Let&apos;s Connect</span>
            </a>
          </div>

          <div className="hero-socials hero-reveal hero-reveal-5">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.instagramUrl || "#contact"}
              target={personalInfo.instagramUrl ? "_blank" : undefined}
              rel={personalInfo.instagramUrl ? "noopener noreferrer" : undefined}
              className="social-pill"
              onClick={handleInstagram}
            >
              <Instagram size={15} />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="hero-visual hero-reveal hero-reveal-3">
          <div className="photo-stage">
            <div className="photo-ring">
              <img
                src={profileImg}
                alt="Sri Mallika Ardhala"
                className="profile-photo"
              />
            </div>

            <span className="tech-float tf-1">Java</span>
            <span className="tech-float tf-2">Spring Boot</span>
            <span className="tech-float tf-3">React</span>
            <span className="tech-float tf-4">JavaScript</span>
            <span className="tech-float tf-5">MySQL</span>
            <span className="tech-float tf-6">AWS</span>
            <span className="tech-float tf-7">Git</span>
            <span className="tech-float tf-8">Docker</span>
          </div>

          <div className="mini-terminal" aria-label="Developer status terminal">
            <div className="mini-term-bar">
              <span />
              <span />
              <span />
              <strong style={{ marginLeft: "6px", color: "var(--muted)", fontWeight: 500 }}>
                developer.sh
              </strong>
            </div>
            <div className="mini-term-body">
              <div>
                <span style={{ color: "var(--success)" }}>$</span> stack --core{" "}
                <span style={{ color: "var(--primary)" }}>Java SpringBoot React</span>
              </div>
              <div>
                <span style={{ color: "var(--primary)" }}>$</span> status --open{" "}
                <span style={{ color: "var(--secondary)" }}>Ready to build</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
