"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Vision() {
  return (
    <section className="py-32 bg-[#0a0908] relative flex items-center justify-center overflow-hidden min-h-[60vh]">
      {/* Animated background glow */}
      <motion.div 
        animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[800px] h-[800px] bg-linear-to-br from-gold/20 to-transparent rounded-full blur-[150px] pointer-events-none" 
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <Quote className="w-16 h-16 text-gold/30 mx-auto mb-10 rotate-180" />
          
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-primary font-light leading-tight md:leading-snug mb-12">
            &quot;I aspire to contribute to international beauty, luxury and lifestyle brands by creating impactful digital experiences that combine <span className="text-gradient-gold font-bold italic">creativity</span>, <span className="text-gradient-gold font-bold italic">strategy</span> and <span className="text-gradient-gold font-bold italic">measurable performance</span>.&quot;
          </h2>

          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gold/50" />
            <p className="text-gold font-serif text-xl tracking-wider uppercase">Mina Yousfi</p>
            <div className="w-12 h-px bg-gold/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
