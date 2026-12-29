import { useState } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "info",
        text: `EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are not configured yet. Please email directly at ${personalInfo.email}.`,
      });
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
          to_email: personalInfo.email,
          reply_to: email,
        },
        { publicKey }
      );

      setStatus({
        type: "success",
        text: "Your message has been delivered to Sri Mallika Ardhala. Thank you for reaching out!",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const detail = err?.text || err?.message || "Network or service error occurred.";
      setStatus({
        type: "error",
        text: `Failed to send message (${detail}). Please email directly at ${personalInfo.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section surface-linen reveal" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-index">08</span>
          <div>
            <span className="section-kicker">Correspondence</span>
            <h2 className="section-title">Get In Touch</h2>
          </div>
        </div>

        <div className="contact-layout">
          <div>
            <p style={{ fontSize: "1.05rem", marginBottom: "22px" }}>
              I am actively looking for 2026 graduate Java Full Stack Developer and Software
              Engineer opportunities. Feel free to send a message or connect directly.
            </p>

            <div>
              <a href={`mailto:${personalInfo.email}`} className="contact-item">
                <Mail size={17} style={{ color: "var(--terracotta)" }} />
                <span>{personalInfo.email}</span>
              </a>

              <a href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`} className="contact-item">
                <Phone size={17} style={{ color: "var(--terracotta)" }} />
                <span>{personalInfo.phone}</span>
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Github size={17} style={{ color: "var(--pine)" }} />
                <span>github.com/SriMallikaArdhala</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Linkedin size={17} style={{ color: "var(--pine)" }} />
                <span>linkedin.com/in/mallika-b97027323</span>
              </a>

              <div className="contact-item">
                <MapPin size={17} style={{ color: "var(--pine)" }} />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="full-name">Full Name</label>
              <input
                id="full-name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email-address">Email Address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Java Full Stack Opportunity / Collaboration"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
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
              className="btn btn-terracotta"
              style={{ width: "100%" }}
              disabled={sending}
            >
              <Send size={16} />
              <span>{sending ? "Sending Message..." : "Send Message"}</span>
            </button>

            {status && (
              <div className={`form-status ${status.type}`} role="status" aria-live="polite">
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
