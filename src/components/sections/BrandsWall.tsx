"use client";

import { motion } from "framer-motion";

const brands = [
  "FERRARI",
  "HONDA",
  "BEAUTY SUCCESS",
  "ORANGE",
  "PHARMA 5",
  "EPILTECH"
];

export function BrandsWall() {
  return (
    <section className="py-24 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold">
          Trusted By Premium Brands
        </h2>
      </div>

      <div className="relative w-full flex overflow-hidden group">
        {/* Gradients for fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-[#0a0a0a] to-transparent z-10" />

        <motion.div 
          className="flex gap-16 md:gap-32 items-center min-w-max pr-16 md:pr-32"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {/* Double the list for seamless loop */}
          {[...brands, ...brands].map((brand, idx) => (
            <div 
              key={idx} 
              className="text-2xl md:text-4xl font-serif text-[#F8F6F2]/30 hover:text-gold transition-colors duration-500 font-bold tracking-wider"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
