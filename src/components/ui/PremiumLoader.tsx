"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function PremiumLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Show the luxurious loader for 2.5 seconds, then reveal the site
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-999 flex items-center justify-center bg-[#111111] overflow-hidden"
        >
          {/* subtle background gradient from the app theme */}
          <div className="absolute inset-0 bg-linear-to-tr from-[#111111] via-transparent to-gold/5 pointer-events-none" />

          <div className="relative flex flex-col items-center">
            {/* Logo/Name Animation */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-gradient-gold uppercase tracking-widest leading-none">
                Mina
              </h1>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-gradient-gold uppercase tracking-widest leading-none mt-2">
                Yousfi
              </h1>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                className="h-px bg-gold/30 mt-8 mx-auto"
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="font-sans text-xs md:text-sm tracking-[0.3em] text-primary/60 mt-6 uppercase"
              >
                Loading Excellence
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
