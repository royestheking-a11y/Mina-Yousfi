"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section className="py-32 bg-[#111111] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4">
            Get In Touch
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl text-primary font-bold">
            Let&apos;s Create Together
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 flex flex-col justify-center space-y-8"
          >
            <p className="text-primary/70 leading-relaxed mb-8">
              Whether you&apos;re looking to elevate your brand, launch a new luxury campaign, or transform your digital presence, I&apos;m here to help.
            </p>

            <div className="space-y-6">
              <a href="mailto:contact@minayousfi.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1a1814] flex items-center justify-center border border-gold/20 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-primary/50">Email</span>
                  <span className="text-primary group-hover:text-gold transition-colors">contact@minayousfi.com</span>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/mina-yousfi-788269195/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1a1814] flex items-center justify-center border border-gold/20 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-primary/50">LinkedIn</span>
                  <span className="text-primary group-hover:text-gold transition-colors">@minayousfi</span>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1a1814] flex items-center justify-center border border-gold/20 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-primary/50">Location</span>
                  <span className="text-primary group-hover:text-gold transition-colors">Morocco</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-2/3 glass-card p-8 md:p-12 rounded-2xl border border-gold/30"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-primary/70">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-[#0a0a0a] border border-gold/20 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-gold transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-primary/70">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-[#0a0a0a] border border-gold/20 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-gold transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-widest text-primary/70">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-[#0a0a0a] border border-gold/20 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-gold transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-primary/70">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-[#0a0a0a] border border-gold/20 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                className="w-full py-4 bg-gold text-[#111111] font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 mt-4"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
