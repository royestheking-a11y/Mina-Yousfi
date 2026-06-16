"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AboutSection() {
  return (
    <section className="relative w-full py-32 bg-luxury-black overflow-hidden flex items-center">
      <div className="absolute inset-0 bg-linear-to-b from-luxury-black via-[#1a1814] to-luxury-black opacity-80" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Magazine Style Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 relative flex justify-center"
          >
            <div className="relative w-[300px] h-[400px] md:w-[450px] md:h-[600px] rounded-t-full overflow-hidden border border-gold/30 shadow-[0_0_50px_rgba(212,180,131,0.1)]">
              <Image
                src="/about.png"
                alt="Mina Yousfi"
                fill
                className="object-cover object-[20%_top] transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-linear-to-t from-luxury-black via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-gold/20 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }} />
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full md:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-gold"></span>
              Introduction
            </h2>
            <h3 className="font-serif text-4xl md:text-6xl text-primary font-bold mb-8 leading-tight">
              Hi, I&apos;m Mina.
            </h3>
            <p className="text-xl md:text-2xl text-primary/80 font-light leading-relaxed mb-10 max-w-xl">
              Marketing strategist, content creator and digital project manager passionate about creating meaningful experiences that connect brands and people.
            </p>
            <div className="flex gap-6">
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold">4+</span>
                <span className="text-xs uppercase tracking-wider text-primary/50 mt-1">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold">4</span>
                <span className="text-xs uppercase tracking-wider text-primary/50 mt-1">Industries</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold">100+</span>
                <span className="text-xs uppercase tracking-wider text-primary/50 mt-1">Campaigns</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
