"use client";

import { motion, Variants } from "framer-motion";
import { Plane, Salad, Leaf, Camera, PartyPopper, Truck } from "lucide-react";

const features = [
  {
    icon: Plane,
    title: "Travel-Themed Experience",
    desc: "Central India's first and only travel-themed café with passport stamp walls, world map murals, and globe decor.",
  },
  {
    icon: Salad,
    title: "100% Pure Vegetarian",
    desc: "Every dish is crafted with the freshest vegetarian ingredients, bursting with global flavors.",
  },
  {
    icon: Leaf,
    title: "Jain Food Available",
    desc: "We respect your dietary preferences with a specially curated Jain-friendly menu.",
  },
  {
    icon: Camera,
    title: "Instagram-Worthy Interiors",
    desc: "Every corner is designed for the perfect photo op. Your feed will thank you.",
  },
  {
    icon: PartyPopper,
    title: "Perfect for Celebrations",
    desc: "Birthdays, anniversaries, friend meetups — we make every occasion unforgettable.",
  },
  {
    icon: Truck,
    title: "Home Delivery Available",
    desc: "Can't visit us? We'll bring the Nomads experience to your doorstep via Zomato.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function WhyChoose() {
  return (
    <section id="about" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-charcoal mb-4"
          >
            Why Choose Nomads?
          </motion.h2>
          <div className="section-divider mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-charcoal-light text-lg max-w-2xl"
          >
            We're not just a café — we're a destination.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card rounded-2xl p-8 group hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-forest flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-offwhite group-hover:text-charcoal transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="text-charcoal-light leading-relaxed font-body">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
