import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[70vh] flex flex-col justify-center">
      {/* Animated subtle gradient blob */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 max-w-3xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Portfolio
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-tight tracking-tight">
            Hi, I'm <span className="text-white">Silvia</span>,
            <br />
            <span className="text-muted-foreground">an Account / Data Analyst.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl"
        >
          25 years old and based in Seville, Spain. Driven by tireless effort and a problem-solving mindset, I turn data into strategy and relationships into results — across revenue management, client success, and digital growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pt-8"
        >
          <button
            data-testid="button-hero-contact"
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            className="group relative inline-flex items-center justify-center px-8 py-3 bg-white text-black font-medium rounded-full overflow-hidden transition-transform active:scale-95"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              Get in touch
            </span>
            <div className="absolute inset-0 bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
