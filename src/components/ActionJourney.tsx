"use client";

import { motion } from "framer-motion";
import { businessLinks } from "@/config/links";
import { ShoppingBag, MessageCircle, MapPin, ArrowRight } from "lucide-react";

export default function ActionJourney() {
  const cards = [
    {
      title: "Order on Zomato",
      desc: "Browse the menu and order your favorites online.",
      cta: "Order Now",
      href: businessLinks.zomato,
      icon: ShoppingBag,
      colorClass: "text-[#E23744]",
      bgBlur: "bg-[#E23744]/20 group-hover:bg-[#E23744]/40",
      iconStr: "zomato",
    },
    {
      title: "Reserve on WhatsApp",
      desc: "Book your table instantly with a quick WhatsApp message.",
      cta: "Reserve Table",
      href: businessLinks.whatsapp,
      icon: MessageCircle,
      colorClass: "text-green-500",
      bgBlur: "bg-green-500/20 group-hover:bg-green-500/40",
      lucideIcon: true,
    },
    {
      title: "Visit The Café",
      desc: "Get directions and experience Central India's first travel-themed café.",
      cta: "Open Maps",
      href: businessLinks.maps,
      icon: MapPin,
      colorClass: "text-gold",
      bgBlur: "bg-gold/20 group-hover:bg-gold/40",
      lucideIcon: true,
    },
  ];

  return (
    <section className="py-24 bg-forest overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-offwhite mb-4"
          >
            Order &bull; Reserve &bull; Visit
          </motion.h2>
          <div className="section-divider mb-6 bg-gold"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.a
              key={idx}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden flex flex-col items-center text-center"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 ${card.bgBlur}`}></div>
              
              <div className="w-20 h-20 bg-offwhite rounded-full flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
                {card.lucideIcon ? (
                  <card.icon className={`w-8 h-8 ${card.colorClass}`} />
                ) : (
                  <span className={`${card.colorClass} font-bold text-xl tracking-tighter italic`}>
                    {card.iconStr}
                  </span>
                )}
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-offwhite mb-2 relative z-10">{card.title}</h3>
              <p className="text-cream/70 mb-6 flex-grow relative z-10">{card.desc}</p>
              
              <div className="flex items-center gap-2 text-gold font-semibold group-hover:translate-x-2 transition-transform relative z-10 mt-auto">
                {card.cta} <ArrowRight className="w-5 h-5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
