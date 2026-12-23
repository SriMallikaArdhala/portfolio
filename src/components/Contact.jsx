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
        text: `Could not send via endpoint. Please email directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleInstagram = (e) => {
    if (!personalInfo.instagramUrl) {
      e.preventDefault();
      onNotice(
        "Instagram profile URL is not configured yet. Set personalInfo.instagramUrl in src/data/portfolioData.js."
      );
    }
  };

  return (
    <section className="section section-alt reveal" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">07 / Contact</span>
          <h2 className="section-title">
            Let&apos;s <span className="accent-text">Connect</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h3 style={{ fontSize: "1.28rem", marginBottom: "8px" }}>Get In Touch</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
              Open to Full Stack Java Developer opportunities, technical discussions, and collaborations.
            </p>

            <div className="contact-links">
              <a href={`mailto:${personalInfo.email}`} className="contact-row">
                <Mail size={18} style={{ color: "var(--primary)" }} />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <Linkedin size={18} style={{ color: "var(--primary)" }} />
                <span>LinkedIn — sri-mallika-ardhala</span>
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <Github size={18} style={{ color: "var(--primary)" }} />
                <span>GitHub — SriMallikaArdhala</span>
              </a>

              <a
                href={personalInfo.instagramUrl || "#contact"}
                target={personalInfo.instagramUrl ? "_blank" : undefined}
                rel={personalInfo.instagramUrl ? "noopener noreferrer" : undefined}
                className="contact-row"
                onClick={handleInstagram}
              >
                <Instagram size={18} style={{ color: "var(--secondary)" }} />
                <span>
                  {personalInfo.instagramUrl ? "Instagram" : "Instagram (Configure URL)"}
                </span>
              </a>

              <div className="contact-row">
                <MapPin size={18} style={{ color: "var(--success)" }} />
                <span>{personalInfo.location}</span>
              </div>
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
