"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Master's in Marketing",
    school: "National School of Business and Management (ENCG Fès)",
    icon: <GraduationCap className="w-6 h-6 text-gold" />
  }
];

const certifications = [
  "Google Analytics",
  "HubSpot Content Marketing",
  "HubSpot Inbound Marketing",
  "Google Digital Marketing"
];

export function Education() {
  return (
    <section className="py-32 bg-[#111111] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 justify-between">
          
          {/* Education */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-gold"></span>
              Education
            </h2>
            
            <div className="space-y-8">
              {education.map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#1a1814] flex items-center justify-center border border-gold/20 shrink-0 shadow-[0_0_15px_rgba(212,180,131,0.05)]">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl text-primary font-bold mb-2">{item.degree}</h4>
                    <p className="text-primary/70 text-sm leading-relaxed">{item.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-gold"></span>
              Certifications
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#1a1814] border border-white/5 p-4 rounded-xl flex items-center gap-3 hover:border-gold/30 transition-colors duration-300"
                >
                  <Award className="w-5 h-5 text-gold/70 shrink-0" />
                  <span className="text-primary/80 text-sm font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
