import React from "react";
import { motion } from "framer-motion";

const expertise = [
  {
    category: "Revenue Management",
    description:
      "Demand forecasting, dynamic pricing strategy, market segmentation, competitor analysis, booking pace monitoring, and revenue optimisation across multiple distribution channels.",
    tools: ["Demand Forecasting", "Dynamic Pricing", "Market Segmentation", "Booking Pace", "OTA Strategy", "Financial Reporting"],
  },
  {
    category: "Hospitality Systems",
    description:
      "Certified and experienced across a wide range of property management and distribution systems, ensuring seamless data mapping, synchronisation, and operational efficiency.",
    tools: ["Opera Cloud PMS", "Protel", "GuestPro", "Ubikos", "Noray", "SuiteClerk", "WinHotels", "Amadeus GDS", "Channel Manager", "OTA Platforms"],
  },
  {
    category: "Account & Client Management",
    description:
      "Building and nurturing long-term client relationships, acting as the primary point of contact, identifying growth opportunities, and aligning cross-departmental teams around shared goals.",
    tools: ["CRM", "Client Onboarding", "Contract Negotiation", "Cross-functional Collaboration", "Account Growth", "KPI Reporting"],
  },
  {
    category: "Digital Marketing & Social Media",
    description:
      "Designing and executing social media strategies from the ground up — content creation, collaboration agreements, community management, and paid advertising campaigns that convert.",
    tools: ["Content Strategy", "Community Management", "Paid Advertising", "Campaign Design", "Brand Collaborations", "Analytics"],
  },
  {
    category: "Data Analysis & Reporting",
    description:
      "Gathering, interpreting, and presenting financial and operational data to identify trends, anomalies, and actionable insights that drive business decisions.",
    tools: ["Financial Analysis", "Revenue Forecasting", "Trend Analysis", "KPI Dashboards", "Reporting", "Excel", "Google Sheets"],
  },
  {
    category: "Customer Experience",
    description:
      "Years of hands-on experience in luxury hospitality, tourism, and F&B — delivering consistently high standards of service, problem-solving under pressure, and making every interaction count.",
    tools: ["Luxury Hospitality", "Guest Relations", "Concierge Services", "Tourism Guidance", "F&B Service", "Conflict Resolution"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Projects() {
  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-serif text-foreground mb-12 flex items-center gap-4">
          Tools & Expertise
          <span className="h-px flex-1 bg-border/50 max-w-[200px]"></span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {expertise.map((area, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -4 }}
              data-testid={`card-expertise-${i}`}
              className="group relative flex flex-col rounded-2xl border border-border/40 bg-card/30 p-6 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-card/50"
            >
              <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {area.category}
              </h3>

              <p className="text-sm text-muted-foreground/80 leading-relaxed font-light mb-5 flex-1">
                {area.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {area.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-3 py-1 rounded-full border border-border/50 text-muted-foreground/70 bg-background/40 font-medium tracking-wide"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.06),transparent_70%)]" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
