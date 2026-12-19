import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function ContactFooter() {
  const [copied, setCopied] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleCopy = (key, val) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `New Portfolio Message from ${formState.name}`,
          _captcha: "false",
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success === "false" || data.success === false) {
        const subject = encodeURIComponent(`Portfolio Message from ${formState.name}`);
        const body = encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
        );
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        setError(
          data.message ||
            "Opening your email app so your message is delivered directly."
        );
        return;
      }

      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      const subject = encodeURIComponent(`Portfolio Message from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setError("Opening your email app to send directly to " + profile.email);
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="pt-24 pb-12 px-5 md:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16"
      >
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
              06 / Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
              Let&apos;s build something impactful.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Looking for a dedicated Java &amp; Backend Developer or Software
              Engineering intern? Feel free to reach out directly.
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleCopy("email", profile.email)}
              className="w-full flex items-center justify-between p-4 rounded-xl glass-card hover:border-blue-500/40 transition-all cursor-pointer"
            >
              <span className="flex items-center gap-3 text-sm text-zinc-200">
                <Mail className="w-4 h-4 text-blue-400" />
                {profile.email}
              </span>
              {copied === "email" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-zinc-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy("phone", profile.phone)}
              className="w-full flex items-center justify-between p-4 rounded-xl glass-card hover:border-blue-500/40 transition-all cursor-pointer"
            >
              <span className="flex items-center gap-3 text-sm text-zinc-200">
                <Phone className="w-4 h-4 text-blue-400" />
                {profile.phone}
              </span>
              {copied === "phone" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-zinc-500" />
              )}
            </button>

            <div className="flex items-center gap-3 p-4 rounded-xl glass-card text-sm text-zinc-300">
              <MapPin className="w-4 h-4 text-blue-400" />
              {profile.location}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            {[
              { label: "GitHub", href: profile.links.github },
              { label: "LinkedIn", href: profile.links.linkedin },
              { label: "PDFWithUs", href: profile.links.pdfwithus },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white hover:border-blue-500/40 transition-all"
              >
                <span>{social.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 md:p-8">
          <h3 className="text-lg font-semibold text-white mb-5">
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500/60"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500/60"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Tell me about the role or project..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500/60 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 disabled:opacity-60 transition-all cursor-pointer shadow-lg shadow-blue-500/20"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? "Sending..." : "Send Message"}</span>
              </button>
              {submitted && (
                <span className="text-xs font-mono text-emerald-400">
                  ✓ Your message has been sent!
                </span>
              )}
              {error && (
                <span className="text-xs font-mono text-rose-400">
                  {error}
                </span>
              )}
            </div>
          </form>
        </div>
      </motion.div>

      {/* Prominent On-Screen Pop-up Confirmation */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-[120] max-w-sm w-[calc(100%-3rem)] rounded-2xl bg-[#10131a]/95 backdrop-blur-xl border border-emerald-500/40 p-4 shadow-[0_20px_50px_rgba(16,185,129,0.2)] flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-white">
                Your message has been sent!
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                Thanks for reaching out. I&apos;ll get back to you soon.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs text-zinc-500 font-mono">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
      </div>
    </footer>
  );
}
