"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Sharma",
    rating: 5,
    quote: "The menu boasts a diverse selection of flavourful dishes and aromatic coffee. The travel theme is absolutely unique in Bhilai!",
  },
  {
    name: "Rahul Verma",
    rating: 5,
    quote: "Excellent interior, ambience, food and service. The passport stamp walls are so creative. Must visit!",
  },
  {
    name: "Sneha Patel",
    rating: 4,
    quote: "From Sandwiches and Pasta to Pizza, Coffee and Brownies, everything tasted amazing. Great place for Instagram photos.",
  },
  {
    name: "Amit Kumar",
    rating: 5,
    quote: "Celebrated my birthday here and it was magical! The staff went above and beyond to make it special.",
  },
  {
    name: "Ananya Gupta",
    rating: 4,
    quote: "Best café in Bhilai hands down. The Nutella Shake is to die for and the interiors are stunning.",
  },
  {
    name: "Vikram Singh",
    rating: 5,
    quote: "A hidden gem in Bhilai! The global flavors menu is incredible. Feels like traveling the world through food.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-forest overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl text-offwhite mb-8"
          >
            What Our Guests Say
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="text-6xl font-heading text-gold mb-2 font-bold tracking-wider">4.2</div>
            <div className="flex gap-1 text-gold mb-3 text-2xl">
              ★★★★<span className="opacity-50">★</span>
            </div>
            <p className="text-cream/80 text-sm uppercase tracking-widest">Based on 479+ reviews</p>
          </motion.div>
        </div>

      </div>

      {/* Marquee Carousel */}
      <div className="relative w-full mt-12 py-8 overflow-hidden group">
        <div className="flex gap-6 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
          
          {/* First Set */}
          {testimonials.map((t, i) => (
            <div key={i} className="glass min-w-[320px] md:min-w-[400px] rounded-2xl p-8 whitespace-normal flex-shrink-0 mx-3">
              <div className="flex gap-1 text-gold mb-4 text-xl">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <span key={starIdx} className={starIdx < t.rating ? "opacity-100" : "opacity-30"}>★</span>
                ))}
              </div>
              <p className="text-offwhite/90 text-lg leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-heading text-xl font-bold border border-gold/30">
                  {t.name.charAt(0)}
                </div>
                <h4 className="font-heading text-gold text-lg">{t.name}</h4>
              </div>
            </div>
          ))}

          {/* Duplicated Set for infinite loop */}
          {testimonials.map((t, i) => (
            <div key={`dup-${i}`} className="glass min-w-[320px] md:min-w-[400px] rounded-2xl p-8 whitespace-normal flex-shrink-0 mx-3">
              <div className="flex gap-1 text-gold mb-4 text-xl">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <span key={starIdx} className={starIdx < t.rating ? "opacity-100" : "opacity-30"}>★</span>
                ))}
              </div>
              <p className="text-offwhite/90 text-lg leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-heading text-xl font-bold border border-gold/30">
                  {t.name.charAt(0)}
                </div>
                <h4 className="font-heading text-gold text-lg">{t.name}</h4>
              </div>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
}
