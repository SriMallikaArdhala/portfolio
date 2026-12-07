import { useState } from "react";
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact({ onPlaceholderLink }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: "error", text: "Please fill in all fields before sending." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!personalInfo.contactFormEndpoint) {
      setStatus({
        type: "info",
        text: `Contact form backend is not configured yet. Please email directly at ${personalInfo.email} or configure personalInfo.contactFormEndpoint in src/data/portfolioData.js.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(personalInfo.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus({ type: "success", text: "Your message has been sent successfully!" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: `Could not send message via endpoint. Please email directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleExternalClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderLink(
        `${label} profile URL is a placeholder. Set personalInfo.${label.toLowerCase()}Url in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <section className="section section-secondary fade-section" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">07. Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h3 style={{ fontSize: "1.25rem", marginBottom: "10px" }}>Contact Information</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              I&apos;m open to entry-level Java Full Stack Developer opportunities, technical
              discussions and professional collaborations.
            </p>

            <div className="contact-list">
              <a href={`mailto:${personalInfo.email}`} className="contact-row">
                <span className="contact-icon">
                  <Mail size={17} />
                </span>
                <span>{personalInfo.email}</span>
              </a>

              <a href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`} className="contact-row">
                <span className="contact-icon">
                  <Phone size={17} />
                </span>
                <span>{personalInfo.phone}</span>
              </a>

              <div className="contact-row">
                <span className="contact-icon">
                  <MapPin size={17} />
                </span>
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <div className="hero-socials">
              <a
                href={personalInfo.githubUrl || "#contact"}
                target={personalInfo.githubUrl ? "_blank" : undefined}
                rel={personalInfo.githubUrl ? "noopener noreferrer" : undefined}
                className="social-pill"
                onClick={(e) => handleExternalClick(e, personalInfo.githubUrl, "GitHub")}
              >
                <Github size={15} />
                <span>GitHub</span>
                {!personalInfo.githubUrl && <span className="placeholder-tag">Placeholder</span>}
              </a>

              <a
                href={personalInfo.linkedinUrl || "#contact"}
                target={personalInfo.linkedinUrl ? "_blank" : undefined}
                rel={personalInfo.linkedinUrl ? "noopener noreferrer" : undefined}
                className="social-pill"
                onClick={(e) => handleExternalClick(e, personalInfo.linkedinUrl, "LinkedIn")}
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                {!personalInfo.linkedinUrl && <span className="placeholder-tag">Placeholder</span>}
              </a>
            </div>
          </div>

          <form className="card" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Opportunity / Collaboration"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%" }}
              disabled={submitting}
            >
              <Send size={16} />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>

            {status && (
              <div className={`form-alert ${status.type}`} role="status" aria-live="polite">
                {status.type === "success" ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                ) : (
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                )}
                <span>{status.text}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
