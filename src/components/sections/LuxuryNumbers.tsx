"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface CounterProps {
  from: number;
  to: number;
  duration: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

function Counter({ from, to, duration, suffix = "", prefix = "", decimals = 0 }: CounterProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(progress * (to - from) + from);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <span ref={nodeRef}>
      {prefix}{count.toFixed(decimals)}{suffix}
    </span>
  );
}

const numbers = [
  { value: 7.3, decimals: 1, suffix: "M+", label: "Accounts Reached" },
  { value: 66.4, decimals: 1, suffix: "K+", label: "Followers Generated" },
  { value: 100, decimals: 0, suffix: "+", label: "Campaigns" },
  { value: 4, decimals: 0, suffix: "", label: "Industries" },
];

export function LuxuryNumbers() {
  return (
    <section className="py-24 bg-[#0a0908] border-y border-gold/10 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-gold/5 to-transparent opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {numbers.map((num, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center space-y-2"
            >
              <h4 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-gold drop-shadow-[0_0_15px_rgba(212,180,131,0.3)]">
                <Counter from={0} to={num.value} duration={2} decimals={num.decimals} suffix={num.suffix} />
              </h4>
              <p className="text-primary/70 uppercase tracking-widest text-xs md:text-sm max-w-[150px]">
                {num.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
