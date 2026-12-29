import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1];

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

    setSending(true);
    setStatus(null);

    try {
      if (serviceId && templateId && publicKey) {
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
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            _subject: subject,
            message,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data?.success === "false") {
          throw new Error(data?.message || "Email delivery service rejected the request.");
        }
      }

      setStatus({
        type: "success",
        text: "Your message has been sent to Sri Mallika Ardhala. Thank you for reaching out!",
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
    <section className="section surface-plum" id="contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="section-index">08</span>
          <div>
            <span className="section-kicker">Correspondence</span>
            <h2 className="section-title">Get In Touch</h2>
          </div>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease }}
          >
            <p style={{ fontSize: "1.05rem", marginBottom: "22px" }}>
              I am actively looking for 2026 graduate Java Full Stack Developer and Software
              Engineer opportunities. Feel free to send a message or connect directly.
            </p>

            <div>
              <a href={`mailto:${personalInfo.email}`} className="contact-item">
                <Mail size={17} style={{ color: "var(--apricot)" }} />
                <span>{personalInfo.email}</span>
              </a>

              <a href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`} className="contact-item">
                <Phone size={17} style={{ color: "var(--apricot)" }} />
                <span>{personalInfo.phone}</span>
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Github size={17} style={{ color: "var(--lavender)" }} />
                <span>github.com/SriMallikaArdhala</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Linkedin size={17} style={{ color: "var(--lavender)" }} />
                <span>linkedin.com/in/mallika-b97027323</span>
              </a>

              <div className="contact-item">
                <MapPin size={17} style={{ color: "var(--lavender)" }} />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
          >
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

            <MagneticButton
              as="button"
              type="submit"
              className="btn btn-apricot"
              style={{ width: "100%" }}
              disabled={sending}
            >
              {sending ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
              <span>{sending ? "Sending Message..." : "Send Message"}</span>
            </MagneticButton>

            {status && (
              <motion.div
                className={`form-status ${status.type}`}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                ) : (
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                )}
                <span>{status.text}</span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
