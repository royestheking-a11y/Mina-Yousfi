"use client";

import { motion } from "framer-motion";
import { LuxuryCard } from "../ui/LuxuryCard";
import { ArrowRight } from "lucide-react";

const stories = [
  {
    title: "Beauty Success",
    before: ["Instagram Growth Challenges", "Limited Visibility"],
    after: ["7.3M Accounts Reached", "66.4K New Followers", "National Campaign Success"],
  },
  {
    title: "Ferrari Digital Score",
    before: ["30%", "Lowest regional ranking"],
    after: ["87%", "Top 5 Western Europe Markets"],
  },
  {
    title: "Honda Lead Generation",
    before: ["Traditional campaigns", "Limited lead flow"],
    after: ["40% increase in qualified leads", "Improved campaign performance"],
  }
];

export function GrowthStories() {
  return (
    <section className="py-32 bg-[#111111] relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4">
            Growth Stories
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl text-primary font-bold">
            Turning Potential Into Performance
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <LuxuryCard className="h-full flex flex-col">
                <h4 className="font-serif text-2xl text-gold font-bold mb-8 text-center">{story.title}</h4>
                
                <div className="flex flex-col gap-8 grow">
                  {/* Before */}
                  <div className="bg-[#1a1814] p-6 rounded-xl border border-white/5 relative">
                    <span className="absolute -top-3 left-6 bg-[#1a1814] px-3 text-xs uppercase tracking-widest text-[#F8F6F2]/50 font-bold border border-white/5 rounded-full">Before</span>
                    <ul className="space-y-3 mt-2">
                      {story.before.map((item, i) => (
                        <li key={i} className="text-[#F8F6F2]/70 text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F8F6F2]/30 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-center -my-6 z-10 relative">
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-gold to-[#8C7047] flex items-center justify-center shadow-[0_0_15px_rgba(212,180,131,0.5)]">
                      <ArrowRight className="text-[#111111] w-5 h-5 rotate-90" />
                    </div>
                  </div>

                  {/* After */}
                  <div className="bg-gold/10 p-6 rounded-xl border border-gold/30 relative grow">
                    <span className="absolute -top-3 left-6 bg-[#1a1814] px-3 text-xs uppercase tracking-widest text-gold font-bold border border-gold/30 rounded-full">After</span>
                    <ul className="space-y-3 mt-2">
                      {story.after.map((item, i) => (
                        <li key={i} className="text-[#F8F6F2] text-sm flex items-start gap-2 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0 shadow-[0_0_5px_rgba(212,180,131,0.8)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </LuxuryCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
