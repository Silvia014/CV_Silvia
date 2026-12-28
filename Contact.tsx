import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const socials = [
  { icon: Github, href: "https://github.com/Silvia014", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/silvia-guerra-2a94261a9/", label: "LinkedIn" },
];

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const configured = Boolean(import.meta.env.VITE_EMAILJS_SERVICE_ID && import.meta.env.VITE_EMAILJS_TEMPLATE_ID && import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="pb-24 pt-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center space-y-8"
      >
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">
          Let's build something.
        </h2>

        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
          {configured ? "Fill in the form and I’ll get back to you." : "Have a question or a project in mind? Message me on LinkedIn."}
        </p>
      </motion.div>

      {/* Form */}
      {configured && <motion.form
        ref={formRef}
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="mt-14 mx-auto max-w-xl space-y-5"
        noValidate
      >
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="from_name" className="block text-sm font-medium text-muted-foreground">
            Name
          </label>
          <input
            id="from_name"
            name="from_name"
            type="text"
            required
            placeholder="Your name"
            data-testid="input-contact-name"
            className="w-full rounded-xl border border-border/50 bg-card/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="reply_to" className="block text-sm font-medium text-muted-foreground">
            Email
          </label>
          <input
            id="reply_to"
            name="reply_to"
            type="email"
            required
            placeholder="your@email.com"
            data-testid="input-contact-email"
            className="w-full rounded-xl border border-border/50 bg-card/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Message */}
        <div className="space-y-1.5">
          <label htmlFor="message" className="block text-sm font-medium text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell me about your project or opportunity..."
            data-testid="input-contact-message"
            className="w-full rounded-xl border border-border/50 bg-card/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={status === "sending" || status === "success"}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="button-contact-submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-medium py-3 px-6 text-sm transition-opacity disabled:opacity-60"
        >
          {status === "sending" ? (
            <>Sending...</>
          ) : status === "success" ? (
            <><CheckCircle className="w-4 h-4" /> Message sent!</>
          ) : (
            <><Send className="w-4 h-4" /> Send message</>
          )}
        </motion.button>

        {/* Error state */}
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-destructive justify-center"
          >
            <AlertCircle className="w-4 h-4" />
            Something went wrong. Please try again later.
          </motion.p>
        )}
      </motion.form>}

      {/* Social links */}
      <div className="flex items-center justify-center gap-6 mt-16">
        {socials.map((social, i) => (
          <motion.a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            data-testid={`link-social-${social.label.toLowerCase()}`}
            whileHover={{ y: -4 }}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <social.icon className="w-5 h-5" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
