"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const brands = [
  {
    id: "01",
    name: "Ferrari",
    category: "Automotive Excellence",
    description: "Orchestrating high-octane brand experiences and exclusive VIP launches that embody the legacy of luxury and performance.",
    accentColor: "group-hover:text-red-500",
    glow: "bg-red-500/10",
    details: [
      "Ferrari Roma Spider Regional Launch",
      "Ferrari 12Cilindri Exclusive Reveal",
      "Formula 1 VIP Paddock Experiences",
      "High-Net-Worth Client Activations"
    ]
  },
  {
    id: "02",
    name: "Honda",
    category: "Dynamic Mobility",
    description: "Driving engagement through large-scale interactive festivals, roadshows, and compelling product launches designed for maximum public impact.",
    accentColor: "group-hover:text-blue-500",
    glow: "bg-blue-500/10",
    details: [
      "Honda Adventure Fest Organization",
      "National Product Launch Campaigns",
      "Experiential Roadshows & Pop-ups",
      "Strategic Marketing & PR Campaigns"
    ]
  },
  {
    id: "03",
    name: "Beauty Success",
    category: "Luxury Cosmetics",
    description: "Crafting multisensory beauty campaigns and influencer partnerships that elevate brand perception and drive deep consumer loyalty.",
    accentColor: "group-hover:text-rose-400",
    glow: "bg-rose-500/10",
    details: [
      "Premium Perfume Launch Campaigns",
      "High-Tier Influencer Marketing",
      "Data-Driven CRM & Loyalty Programs",
      "In-Store Experiential Activations"
    ]
  }
];

export function BrandGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeBrand = brands[activeIndex];

  return (
    <section id="work" className="py-32 bg-[#0a0908] relative min-h-screen flex items-center">
      {/* Background glow based on active brand */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] ${activeBrand.glow} mix-blend-screen opacity-50`}
          />
        </AnimatePresence>
        {/* <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" /> */}
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-20">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4 flex items-center gap-4">
            <span className="w-12 h-px bg-gold"></span>
            Interactive Portfolio
          </h2>
          <h3 className="font-serif text-4xl md:text-6xl text-primary font-bold">
            Brand Experiences
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column: Brand List */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center space-y-8">
            {brands.map((brand, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={brand.id}
                  onClick={() => setActiveIndex(index)}
                  className="group relative flex items-center gap-8 text-left w-full transition-all duration-500"
                >
                  <span className={`font-serif text-xl md:text-2xl transition-colors duration-500 ${isActive ? 'text-gold' : 'text-primary/30 group-hover:text-primary/60'}`}>
                    {brand.id}
                  </span>
                  <div className="flex flex-col">
                    <span className={`font-serif text-4xl md:text-5xl font-bold transition-all duration-500 ${isActive ? 'text-primary translate-x-4' : 'text-primary/40 group-hover:text-primary/80'}`}>
                      {brand.name}
                    </span>
                    <span className={`text-xs uppercase tracking-widest mt-2 transition-all duration-500 ${isActive ? 'text-gold opacity-100 translate-x-4' : 'opacity-0 -translate-x-4'}`}>
                      {brand.category}
                    </span>
                  </div>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute -left-6 w-1 h-full bg-gold rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Brand Details */}
          <div className="w-full lg:w-7/12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBrand.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-[#111111]/80 backdrop-blur-xl border border-gold/20 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
              >
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2" />

                <h4 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-4">
                  The {activeBrand.name} Experience
                </h4>
                <p className="text-primary/70 text-lg font-light leading-relaxed mb-10">
                  {activeBrand.description}
                </p>

                <div className="space-y-6">
                  {activeBrand.details.map((detail, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1) }}
                      className="flex items-center gap-5 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-gold/10 flex items-center justify-center shrink-0 group-hover:border-gold group-hover:bg-gold/5 transition-all duration-500">
                        <ChevronRight className="w-5 h-5 text-gold/50 group-hover:text-gold transition-colors" />
                      </div>
                      <span className="text-lg text-primary/80 group-hover:text-primary transition-colors duration-300 font-light tracking-wide">
                        {detail}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
