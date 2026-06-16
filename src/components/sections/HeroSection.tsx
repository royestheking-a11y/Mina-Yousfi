"use client";

import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import { FloatingParticles } from "../ui/FloatingParticles";

export function HeroSection() {
  const { scrollY } = useScroll();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#111111]">
      <FloatingParticles />

      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Image
          src="/herosecction.png"
          alt="Mina Yousfi Background"
          fill
          className="object-cover object-[65%_center] md:object-center opacity-80 md:opacity-90"
          priority
        />
        {/* Lighter dark gradient from left to ensure text readability without hiding the image */}
        <div className="absolute inset-0 bg-linear-to-r from-[#111111]/80 via-[#111111]/30 to-transparent z-10" />
        {/* Gradient from bottom for the stat cards */}
        <div className="absolute inset-0 bg-linear-to-t from-[#111111] via-[#111111]/40 to-transparent z-10" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-between w-full min-h-dvh pt-24 pb-12">
        
        {/* Spacer for vertical balance */}
        <div className="hidden md:block flex-1" />

        {/* Left Aligned Content */}
        <div className="max-w-2xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary/70 mb-4"
          >
            Marketing Strategist
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-6xl md:text-[6rem] lg:text-[7.5rem] font-bold text-gradient-gold leading-none mb-6 uppercase tracking-tight"
          >
            Mina <br />
            Yousfi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm md:text-base lg:text-lg text-primary uppercase tracking-[0.2em] max-w-xl mb-6 leading-relaxed font-light"
          >
            Crafting Digital Experiences<br />That People Remember
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-[10px] md:text-xs text-gold uppercase tracking-[0.2em] mb-12 flex flex-wrap gap-x-4 gap-y-2"
          >
            <span>Luxury</span>
            <span>•</span>
            <span>Beauty</span>
            <span>•</span>
            <span>Automotive</span>
            <span>•</span>
            <span>Brand Experiences</span>
          </motion.div>

          <motion.button
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-fit px-8 py-4 bg-[#1a1a1a]/50 backdrop-blur-md border border-gold/40 text-gold rounded-full uppercase tracking-widest text-xs hover:bg-gold hover:text-[#111111] transition-all duration-300 flex items-center gap-4 group cursor-pointer"
          >
            Discover My Work
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center group-hover:border-[#111111] transition-colors">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </span>
          </motion.button>
        </div>

        {/* Bottom Stats Cards */}
        <div className="w-full mt-16 md:mt-12 flex-1 flex flex-col justify-end">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap md:flex-nowrap justify-center lg:justify-end gap-4"
          >
            {[
              { icon: "user", number: "7.3M+", label: "Accounts\nReached" },
              { icon: "users", number: "66.4K+", label: "New Followers\nGenerated" },
              { icon: "diamond", number: "3+", label: "Premium\nIndustries" },
              { icon: "star", number: "100+", label: "Campaigns\nDelivered" }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="glass-card bg-[#111111]/60 border border-gold/20 p-4 lg:p-6 rounded-2xl flex-1 min-w-[140px] max-w-[200px] text-center backdrop-blur-md hover:border-gold/40 transition-colors"
              >
                {/* Subtle top icon representing the stat - using simple SVGs for luxury minimal feel */}
                <div className="flex justify-center mb-3 text-gold/60">
                  {stat.icon === "user" && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
                  {stat.icon === "users" && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
                  {stat.icon === "diamond" && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13"/><path d="M13 3l3 6-4 13"/></svg>}
                  {stat.icon === "star" && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
                </div>
                <div className="text-gold font-serif text-2xl md:text-3xl font-normal mb-2 tracking-tight">{stat.number}</div>
                <div className="text-[9px] md:text-[10px] text-primary/70 uppercase tracking-widest whitespace-pre-line leading-relaxed">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
