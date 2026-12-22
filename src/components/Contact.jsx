import { useState } from "react";
import { AlertCircle, CheckCircle2, Github, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact({ onNotice }) {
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!personalInfo.contactFormEndpoint) {
      setStatus({
        type: "info",
        text: `Contact form backend is not configured. Please email directly at ${personalInfo.email}.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(personalInfo.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ type: "success", text: "Message sent successfully!" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: `Unable to send via endpoint. Please email directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleInstagramClick = (e) => {
    if (!personalInfo.instagramUrl) {
      e.preventDefault();
      onNotice(
        "Instagram profile URL is not configured yet. Add personalInfo.instagramUrl in src/data/portfolioData.js."
      );
    }
  };

  return (
    <section className="section reveal" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">06 / Contact</span>
          <h2 className="section-title">
            Let&apos;s <span className="highlight-lime">Connect</span> &amp; Build
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>Direct Channels</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
              Open to Full Stack Java Developer, Backend Developer, and Software Engineer roles.
            </p>

            <div className="contact-links">
              <a href={`mailto:${personalInfo.email}`} className="contact-link-row">
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-icon">
                  <Linkedin size={18} />
                </span>
                <span>LinkedIn — sri-mallika-ardhala</span>
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-icon">
                  <Github size={18} />
                </span>
                <span>GitHub — SriMallikaArdhala</span>
              </a>

              <a
                href={personalInfo.instagramUrl || "#contact"}
                target={personalInfo.instagramUrl ? "_blank" : undefined}
                rel={personalInfo.instagramUrl ? "noopener noreferrer" : undefined}
                className="contact-link-row"
                onClick={handleInstagramClick}
              >
                <span className="contact-icon">
                  <Instagram size={18} />
                </span>
                <span>
                  {personalInfo.instagramUrl ? "Instagram" : "Instagram (Configure URL)"}
                </span>
              </a>

              <div className="contact-link-row">
                <span className="contact-icon">
                  <MapPin size={18} />
                </span>
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          <form className="contact-panel" onSubmit={handleSubmit} noValidate>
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
                placeholder="Role / Technical Collaboration"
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
