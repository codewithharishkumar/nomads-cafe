"use client";

import { motion } from "framer-motion";
import { Plane, Compass, MapPin, Globe, ChevronDown, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { businessLinks } from "@/config/links";

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_bg.webp"
          alt="The Nomads Café interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <Plane className="absolute top-1/4 left-[10%] w-12 h-12 text-white/20 animate-[float_6s_ease-in-out_infinite]" />
        <Compass className="absolute top-1/3 right-[15%] w-16 h-16 text-white/10 animate-[float_8s_ease-in-out_1s_infinite]" />
        <MapPin className="absolute bottom-1/3 left-[20%] w-10 h-10 text-white/20 animate-[float_7s_ease-in-out_2s_infinite]" />
        <Globe className="absolute bottom-1/4 right-[10%] w-20 h-20 text-white/10 animate-[float_9s_ease-in-out_3s_infinite]" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-6"
        >
          <div className="text-gold tracking-[0.2em] text-sm md:text-base font-semibold flex items-center gap-2 uppercase premium-text-shadow">
            <span>✈</span> Central India's First Travel-Themed Café
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gold"></div>
          <div className="bg-forest-dark/80 border border-green-500/50 text-green-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 premium-text-shadow backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            100% Pure Vegetarian
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl text-offwhite mb-6 leading-tight premium-text-shadow"
        >
          Taste Beyond Borders
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-cream/90 text-lg md:text-xl max-w-2xl mb-10 font-light premium-text-shadow"
        >
          Every dish tells a story. Every corner inspires adventure. Discover an unforgettable dining experience crafted for explorers, food lovers, and celebration seekers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <a
            href={businessLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-charcoal px-8 py-4 rounded-full font-semibold text-lg hover:shadow-[0_0_20px_rgba(229,184,90,0.5)] hover:bg-[#F0D080] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite"
          >
            Reserve on WhatsApp
          </a>
          <a
            href={businessLinks.zomato}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-coral text-offwhite px-8 py-4 rounded-full font-semibold text-lg hover:shadow-[0_0_20px_rgba(217,123,79,0.5)] hover:bg-[#E89B75] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            Order Online
          </a>
          <a
            href="#menu"
            onClick={(e) => handleScroll(e, "#menu")}
            className="border-2 border-offwhite text-offwhite px-8 py-4 rounded-full font-semibold text-lg hover:bg-offwhite hover:text-charcoal transition-all transform hover:-translate-y-1 glass flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite"
          >
            Explore Menu
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center justify-center gap-6 text-cream/80 text-sm font-medium uppercase tracking-wider premium-text-shadow"
        >
          <div className="flex items-center gap-1">
            <span className="text-gold">★★★★★</span>
            <span>4.2 Rating</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-cream/50"></div>
          <div>479+ Happy Guests</div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-offwhite animate-[scroll-indicator_2s_ease-in-out_infinite]"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
