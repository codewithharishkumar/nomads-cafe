"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Cake, Heart, Users, Star } from "lucide-react";

const celebrations = [
  {
    icon: Cake,
    title: "Birthday Celebrations",
    desc: "Themed décor, custom cakes, and photo-worthy setups",
  },
  {
    icon: Heart,
    title: "Anniversary Gatherings",
    desc: "Intimate settings for your special milestone moments",
  },
  {
    icon: Users,
    title: "Friends Meetups",
    desc: "The perfect hangout spot for your crew",
  },
  {
    icon: Star,
    title: "Special Occasions",
    desc: "Corporate events, farewells, and more",
  },
];

export default function Celebrations() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="celebrations" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] lg:h-[700px] w-full rounded-2xl p-4"
          >
            {/* Decorative Frame */}
            <div className="absolute inset-0 border-2 border-gold/40 rounded-2xl translate-x-4 translate-y-4"></div>
            
            {/* Image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl z-10">
             <Image
  src="/exp_celebration.webp"
  alt="..."
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="..."
/>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mb-6">
              Make Every Moment Magical
            </h2>
            <p className="text-charcoal-light text-lg mb-10 leading-relaxed">
              From intimate birthday celebrations to grand anniversary parties, Nomads Café is your perfect venue. Our travel-themed décor adds a unique touch to every occasion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {celebrations.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="glass-card rounded-xl p-6 group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-coral/10 flex items-center justify-center mb-4 group-hover:bg-coral/20 transition-colors">
                    <item.icon className="w-6 h-6 text-coral" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal-light">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#reservation"
              onClick={(e) => handleScroll(e, "#reservation")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gold text-charcoal px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all"
            >
              Plan Your Celebration
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
