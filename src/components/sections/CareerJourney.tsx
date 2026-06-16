"use client";

import { motion } from "framer-motion";

const journeyData = [
  {
    company: "Beauty Success Morocco",
    role: "Digital Project Manager",
    period: "2025-Present",
    achievements: [
      "7.3M Accounts Reached",
      "66.4K New Followers",
      "National Beauty Campaigns",
      "Influencer Activations",
      "CRM & E-commerce Growth"
    ]
  },
  {
    company: "Ferrari Morocco",
    role: "Marketing & Communication",
    period: "2024-2025",
    achievements: [
      "Ferrari Roma Spider Launch",
      "Ferrari 12Cilindri Launch",
      "Formula 1 Premium Events",
      "VIP Client Experiences",
      "Digital Score 30% → 87%"
    ]
  },
  {
    company: "Honda Morocco",
    role: "Marketing & Communication",
    period: "2024-2025",
    achievements: [
      "40% Lead Increase",
      "Honda Adventure Fest",
      "Product Launches",
      "National Roadshows",
      "Multi-channel Campaigns"
    ]
  },
  {
    company: "Epiltech",
    role: "Social Media Manager | Digital Project Manager",
    period: "2021-2024",
    achievements: [
      "Lead Generation",
      "Inbound Marketing",
      "Content Strategy",
      "Influence Marketing"
    ]
  }
];

export function CareerJourney() {
  return (
    <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-olive opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4">
            Experience
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl text-primary font-bold">
            Career Journey
          </h3>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-gold/30 to-transparent md:-translate-x-1/2" />

          {journeyData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-20 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[20px] md:left-1/2 top-0 w-3 h-3 bg-gold rounded-full translate-x-[-5.5px] md:translate-x-[-6.5px] shadow-[0_0_15px_rgba(212,180,131,0.8)] z-10" />

              <div className={`pl-12 md:pl-0 w-full md:w-1/2 ${index % 2 === 0 ? "md:text-left md:pl-16" : "md:text-right md:pr-16"}`}>
                <p className="text-gold font-serif text-xl md:text-2xl font-bold mb-1">{item.company}</p>
                <p className="text-primary/80 uppercase tracking-widest text-xs md:text-sm mb-2">{item.role}</p>
                <p className="text-olive font-medium text-sm mb-6 inline-block bg-gold/10 px-3 py-1 rounded-full">{item.period}</p>
                
                <ul className={`flex flex-col gap-2 ${index % 2 === 0 ? "items-start" : "md:items-end items-start"}`}>
                  {item.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-center gap-2 text-primary/70 text-sm md:text-base">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gold/50 ${index % 2 === 0 ? "order-first" : "md:order-last order-first"}`} />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
