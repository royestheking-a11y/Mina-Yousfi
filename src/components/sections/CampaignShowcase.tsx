"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play, Camera, Star, Sparkles, Car } from "lucide-react";

import type { ElementType } from "react";

interface Campaign {
  id: string;
  brand: string;
  title: string;
  description: string;
  link: string;
  icon: ElementType;
}

const campaigns: Campaign[] = [
  {
    id: "01",
    brand: "Honda Motos Maroc",
    title: "Morocco Adventure Fest",
    description: "Revivez l'événement avec plus de 400 passionnés de moto à Dada's Bike pour découvrir la gamme Honda.",
    link: "https://www.instagram.com/p/DAl3Ym-sguZ/",
    icon: Play
  },
  {
    id: "02",
    brand: "Honda Motos Maroc",
    title: "Africa Twin CRF1100",
    description: "Découverte exclusive de l'Africa Twin 2024 au Showroom de Casablanca.",
    link: "https://www.instagram.com/p/C_tGxBhO1Vc/",
    icon: Camera
  },
  {
    id: "03",
    brand: "Honda Maroc Official",
    title: "Honda Jazz Goulou Bazz",
    description: "Maxi performance, mini prix. Campagne promotionnelle pour la nouvelle Honda Jazz.",
    link: "https://www.instagram.com/p/DBRhbeWty5L/",
    icon: Car
  },
  {
    id: "04",
    brand: "Ferrari",
    title: "Roma Spider Unboxing",
    description: "Unboxing exclusif et live de la Ferrari Roma Spider depuis Univers Motors Premium.",
    link: "https://www.instagram.com/p/DHeH8FaPQy6/",
    icon: Star
  },
  {
    id: "05",
    brand: "Exclusive Campaign",
    title: "Brand Activation",
    description: "Aperçu de la stratégie de contenu et de l'activation digitale de nos marques partenaires.",
    link: "https://www.instagram.com/p/DFgDyxWJpuM/",
    icon: Camera
  },
  {
    id: "06",
    brand: "Exclusive Campaign",
    title: "Premium Showcase",
    description: "Mise en avant des produits de luxe dans un cadre exceptionnel.",
    link: "https://www.instagram.com/p/C-yRQrFMjIj/",
    icon: Play
  },
  {
    id: "07",
    brand: "Beauty Success",
    title: "Nouveautés Sisley",
    description: "Focus sur les nouveautés Sisley : le maquillage comme une extension du soin.",
    link: "https://www.instagram.com/p/DXEwB8QCmoX/",
    icon: Sparkles
  },
  {
    id: "08",
    brand: "Exclusive Campaign",
    title: "Influencer Partnership",
    description: "Campagne digitale pour promouvoir l'excellence et l'image de marque.",
    link: "https://www.instagram.com/p/DZSTRKSKFos/",
    icon: Camera
  },
  {
    id: "09",
    brand: "Beauty Success",
    title: "Spéciale Amour",
    description: "Playlist spéciale Amour et campagne promotionnelle pour la Saint-Valentin.",
    link: "https://www.instagram.com/p/DUpqWDGCvXp/",
    icon: Star
  }
];

export function CampaignShowcase() {
  return (
    <section className="py-32 bg-[#111111] relative z-10" id="showcase">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-gold/20 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6"
          >
            <span className="w-12 h-px bg-gold"></span>
            Featured Works
            <span className="w-12 h-px bg-gold"></span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary font-bold max-w-3xl leading-tight"
          >
            Campaign Showcase
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-primary/60 mt-6 max-w-2xl font-light text-lg"
          >
            A curated selection of live campaigns and exclusive brand activations. Click to explore the live content on Instagram.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {campaigns.map((campaign, index) => {
            const Icon = campaign.icon;
            return (
              <motion.a
                key={campaign.id}
                href={campaign.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-[#1a1a1a]/50 border border-white/5 rounded-2xl p-8 hover:bg-[#222222]/80 hover:border-gold/30 transition-all duration-500 overflow-hidden block"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-[#111111] transition-all duration-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-primary/50 group-hover:text-gold group-hover:border-gold/50 transition-all duration-500 transform group-hover:rotate-45">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-auto">
                    <h4 className="text-gold text-xs uppercase tracking-[0.2em] mb-3 font-semibold">
                      {campaign.brand}
                    </h4>
                    <h3 className="font-serif text-2xl text-primary font-bold mb-3 group-hover:text-white transition-colors duration-300">
                      {campaign.title}
                    </h3>
                    <p className="text-primary/60 text-sm font-light leading-relaxed line-clamp-3">
                      {campaign.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
