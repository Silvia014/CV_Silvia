import React from "react";
import { motion } from "framer-motion";

const degrees = [
  {
    degree: "Bootcamp GitHub Agentic AI Developer",
    school: "Código Facilito",
    period: "Dec 28, 2026",
    note: "Completed more than 12 hours of training",
  },
  {
    degree: "AI Engineering",
    school: "4Geeks Academy · Madrid",
    period: "May 2026 – Present",
  },
  {
    degree: "Revenue Management & Business Administration",
    school: "Universidad Iriarte",
    period: "Aug 2024 – Feb 2025",
    grade: "97.86 / 100",
  },
  {
    degree: "Hotel Management & Business Administration",
    school: "CPD Certification & iAP",
    period: "May 2023 – Nov 2023",
    grade: "83 / 100",
    note: "Online — United Kingdom",
  },
  {
    degree: "Higher Education Diploma in Guide, Information & Tourist Assistance",
    school: "V Centenario",
    period: "Sep 2020 – Jun 2022",
    grade: "9 / 10",
  },
  {
    degree: "Intermediate Vocational Education in Culinary & Gastronomy Studies",
    school: "Maese Rodrigo",
    period: "Sep 2017 – Jun 2019",
    grade: "7 / 10",
  },
];

const certifications = [
  {
    title: "Foundations of Hospitality Marketing & Travel Agents Operations",
    issuer: "Dubai College of Tourism (DCT)",
    period: "Jul 2024 – Present",
  },
  {
    title: "Revenue Management, Pricing Strategies & Distribution Channels",
    issuer: "Dubai College of Tourism (DCT)",
    period: "Jun 2024 – Present",
  },
  {
    title: "Opera Cloud Property Management System",
    issuer: "Oracle",
    period: "May – Jun 2024",
  },
  {
    title: "Amadeus GDS & Computer Systems Networking",
    issuer: "TurisCenter Madrid",
    period: "Mar – May 2024",
    grade: "10 / 10",
  },
];

const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "C1 · CAE Cambridge" },
  { name: "French", level: "B2 · DELF B2" },
  { name: "Italian", level: "B1" },
  { name: "German", level: "A2" },
];

export default function Education() {
  return (
    <section id="education" className="space-y-16">
      {/* Formal Education */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-serif text-foreground mb-12 flex items-center gap-4">
          Education
          <span className="h-px flex-1 bg-border/50 max-w-[200px]"></span>
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {degrees.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-testid={`card-education-${i}`}
              className="group p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/20 group-hover:via-primary group-hover:to-primary/20 transition-all duration-700" />
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="text-sm font-medium text-primary/80">{item.period}</div>
                {item.grade && (
                  <span className="text-xs px-2 py-0.5 rounded-full border border-primary/20 text-primary/70 shrink-0">
                    {item.grade}
                  </span>
                )}
              </div>
              <h3 className="text-base font-medium text-foreground mb-1 leading-snug">
                {item.degree}
              </h3>
              <div className="text-sm text-muted-foreground font-serif italic">
                {item.school}
              </div>
              {item.note && (
                <div className="text-xs text-muted-foreground/50 mt-1">{item.note}</div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h3 className="text-xl font-serif text-foreground mb-8 flex items-center gap-4">
          Certifications & Training
          <span className="h-px flex-1 bg-border/50 max-w-[160px]"></span>
        </h3>

        <div className="space-y-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-testid={`card-cert-${i}`}
              className="group flex items-start gap-5 py-4 border-b border-border/30 last:border-0"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0 group-hover:bg-primary transition-colors" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {cert.title}
                </div>
                <div className="text-xs text-muted-foreground/70 mt-0.5 font-serif italic">
                  {cert.issuer}
                </div>
              </div>
              <div className="text-xs text-muted-foreground/50 shrink-0 text-right">
                {cert.period}
                {cert.grade && <div className="text-primary/60 mt-0.5">{cert.grade}</div>}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Languages */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h3 className="text-xl font-serif text-foreground mb-6 flex items-center gap-4">
          Languages
          <span className="h-px flex-1 bg-border/50 max-w-[120px]"></span>
        </h3>

        <div className="flex flex-wrap gap-3">
          {languages.map((lang, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-testid={`badge-language-${i}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/40 hover:border-primary/40 transition-colors"
            >
              <span className="text-sm font-medium text-foreground">{lang.name}</span>
              <span className="text-xs text-muted-foreground/60">{lang.level}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
