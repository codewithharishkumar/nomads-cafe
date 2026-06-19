"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const experiences = [
  {
    image: "/exp_global.webp",
    title: "Global Flavors",
    desc: "From Italian pasta to Asian noodles, travel the world one bite at a time.",
  },
  {
    image: "/exp_celebration.webp",
    title: "Celebration Destination",
    desc: "Birthdays, anniversaries, milestones — we make every moment magical.",
  },
  {
    image: "/exp_ambience.webp",
    title: "Cozy Ambience",
    desc: "Warm lights, vintage maps, and the aroma of freshly brewed coffee.",
  },
  {
    image: "/exp_insta.webp",
    title: "Insta-Worthy Moments",
    desc: "Designed for the gram. Every corner tells a story worth sharing.",
  },
];

export default function Experiences() {
  return (
    <section className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-charcoal mb-4"
          >
            Signature Experiences
          </motion.h2>
          <div className="section-divider mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-charcoal-light text-lg max-w-2xl"
          >
            More than a café. It's a journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative h-80 md:h-96 rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent transition-opacity duration-300 group-hover:opacity-80"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="font-heading text-3xl font-semibold text-offwhite mb-2">
                  {exp.title}
                </h3>
                <p className="text-cream/90 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
