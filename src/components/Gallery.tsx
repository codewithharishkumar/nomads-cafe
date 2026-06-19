"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Eye, MapPin, Coffee, Cake, Utensils } from "lucide-react";

const galleryItems = [
  { type: "image", src: "/gallery_interior.webp", alt: "Travel-themed interior", heightClass: "h-80" },
  { type: "gradient", gradient: "from-[#3E6B61] to-[#2D5249]", icon: MapPin, alt: "World map wall", heightClass: "h-64" },
  { type: "gradient", gradient: "from-[#E5B85A] to-[#D97B4F]", icon: Coffee, alt: "Cozy coffee corner", heightClass: "h-96" },
  { type: "image", src: "/exp_ambience.webp", alt: "Warm seating area", heightClass: "h-72" },
  { type: "gradient", gradient: "from-[#D97B4F] to-[#E5B85A]", icon: Cake, alt: "Celebration setup", heightClass: "h-80" },
  { type: "image", src: "/exp_celebration.webp", alt: "Birthday celebration", heightClass: "h-64" },
  { type: "gradient", gradient: "from-[#5A8A7F] to-[#3E6B61]", icon: Utensils, alt: "Dining experience", heightClass: "h-96" },
  { type: "image", src: "/exp_global.webp", alt: "Global cuisine spread", heightClass: "h-72" },
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const handleClose = () => setSelectedItem(null);

  return (
    <section id="gallery" className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-charcoal mb-4"
          >
            Every Corner Tells a Story
          </motion.h2>
          <div className="section-divider mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-charcoal-light text-lg max-w-2xl"
          >
            Designed for conversations, celebrations, and unforgettable memories.
          </motion.p>
        </div>

        <div className="masonry-grid">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (idx % 3) * 0.1, duration: 0.6 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group mb-4 ${item.heightClass}`}
              onClick={() => setSelectedItem(item)}
            >
              {item.type === "image" ? (
                <Image
                  src={item.src as string}
                  alt={item.alt}
                  fill
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                  {item.icon && <item.icon className="w-24 h-24 text-white/30" />}
                </div>
              )}
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Eye className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 delay-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={handleClose}
          >
            <button
              onClick={handleClose}
              aria-label="Close image gallery"
              className="absolute top-6 right-6 text-white hover:text-gold transition-colors z-50 bg-black/50 p-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-[90%] max-h-[90vh] aspect-[4/3] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === "image" ? (
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                   sizes="100vw"
                  className="object-contain bg-black/90"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${selectedItem.gradient} flex flex-col items-center justify-center`}>
                  {selectedItem.icon && <selectedItem.icon className="w-48 h-48 text-white/30 mb-8" />}
                  <p className="text-white text-2xl font-heading tracking-wide opacity-50">{selectedItem.alt}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
