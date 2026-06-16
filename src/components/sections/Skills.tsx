"use client";

import { motion } from "framer-motion";
import { LuxuryCard } from "../ui/LuxuryCard";
import { Lightbulb, Edit3, BarChart, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Strategy",
    icon: <Lightbulb className="w-8 h-8 text-gold" />,
    skills: ["Digital Strategy", "Brand Communication", "Market Research", "Customer Journey"]
  },
  {
    title: "Content",
    icon: <Edit3 className="w-8 h-8 text-gold" />,
    skills: ["Content Marketing", "Storytelling", "Copywriting", "Social Media"]
  },
  {
    title: "Performance",
    icon: <BarChart className="w-8 h-8 text-gold" />,
    skills: ["Google Analytics", "CRM & Email Marketing", "KPI Analysis", "SEO"]
  },
  {
    title: "Leadership",
    icon: <Users className="w-8 h-8 text-gold" />,
    skills: ["Project Management", "Stakeholder Management", "Agency Coordination", "Campaign Planning"]
  }
];

export function Skills() {
  return (
    <section className="py-32 bg-luxury-black relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4">
            Expertise
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl text-primary font-bold">
            Skills Showcase
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <LuxuryCard className="h-full group">
                <div className="mb-8 w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center border border-gold/20 shadow-[0_0_20px_rgba(212,180,131,0.1)] group-hover:border-gold/60 group-hover:shadow-[0_0_30px_rgba(212,180,131,0.2)] transition-all duration-500">
                  {category.icon}
                </div>
                <h4 className="font-serif text-2xl text-primary font-bold mb-6 group-hover:text-gold transition-colors duration-300">
                  {category.title}
                </h4>
                <ul className="space-y-4">
                  {category.skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-primary/70 text-sm">
                      <span className="w-1 h-1 rounded-full bg-gold/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </LuxuryCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
