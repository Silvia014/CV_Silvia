import React from "react";
import { motion } from "framer-motion";

const jobs = [
  {
    role: "Account Manager / Data & Revenue Analyst",
    company: "Aibo Solutions",
    period: "Apr 2025 — Present",
    location: "Arona, Canarias · Hybrid",
    description:
      "Managing clients' technology infrastructure and software — PMS, channel managers, and related systems — ensuring accurate data mapping and synchronisation. Building and maintaining revenue forecasting models, evaluating pricing and sales strategies, and collaborating across marketing, sales, and finance to align on growth targets. Serving as the main point of contact for clients, building long-term relationships and identifying opportunities to grow the business.",
  },
  {
    role: "Revenue Analyst · Reservations & Social Media Manager",
    company: "Ohliving Luxury in Sevilla",
    period: "Dec 2024 — Apr 2025",
    location: "Sevilla · On-site",
    description:
      "Tracked and improved company revenue through demand forecasting, market segmentation, competitor analysis, and dynamic pricing strategies. Simultaneously led social media: designed and executed content strategies, negotiated collaboration agreements, managed community engagement, and ran advertising campaigns to convert followers into loyal customers.",
  },
  {
    role: "Front Desk & Reservations Agent",
    company: "Mercer Hoteles",
    period: "Jun 2022 — Dec 2024",
    location: "Sevilla · On-site",
    description:
      "Part of the front desk and concierge team at a 5-star luxury hotel. Managed reservations, processed payments, coordinated guest events and drivers, and acted as a city ambassador — providing personalised recommendations and ensuring every guest experienced a warm, seamless stay from arrival to check-out.",
  },
  {
    role: "Tour Guide",
    company: "Oficina de Turismo Sevilla",
    period: "Oct 2021 — Jun 2022",
    location: "Sevilla · On-site",
    description:
      "Assisted international tourists at the city tourism office — answering questions, recommending highlights, and solving visitor problems. Led themed guided tours across the city: historical, family-friendly, and senior-focused itineraries.",
  },
  {
    role: "Hostess & Front Waitress",
    company: "Basilippo Oleoturismo",
    period: "Sep 2019 — Oct 2021",
    location: "El Viso del Alcor, Andalucía · On-site",
    description:
      "Associated with Trafalgar Tours. Delivered high-quality front-of-house service at an olive oil tourism experience renowned for its specialty Basilippo oil, exceptional food, and professional customer care.",
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-serif text-foreground mb-12 flex items-center gap-4">
          Experience
          <span className="h-px flex-1 bg-border/50 max-w-[200px]"></span>
        </h2>

        <div className="space-y-12">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative grid md:grid-cols-4 gap-4 md:gap-8"
              data-testid={`card-experience-${i}`}
            >
              <div className="md:col-span-1 pt-1 space-y-1">
                <div className="text-sm font-medium text-muted-foreground/80">
                  {job.period}
                </div>
                <div className="text-xs text-muted-foreground/50">
                  {job.location}
                </div>
              </div>
              <div className="md:col-span-3 space-y-3">
                <div>
                  <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors">
                    {job.role}
                  </h3>
                  <div className="text-muted-foreground font-serif italic mt-1">
                    {job.company}
                  </div>
                </div>
                <p className="text-muted-foreground/90 leading-relaxed font-light">
                  {job.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
