"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Camera, ShoppingBag, Plus, X } from "lucide-react";
import { businessLinks } from "@/config/links";

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Show after scrolling past hero section (approx 500px)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const actions = [
    {
      icon: ShoppingBag,
      label: "Order Online",
      href: businessLinks.zomato, // or swiggy, or a generic ordering page
      color: "bg-coral text-white",
    },
    {
      icon: Camera,
      label: "Instagram",
      href: businessLinks.instagram,
      color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 text-white",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: businessLinks.whatsapp,
      color: "bg-green-500 text-white",
    },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 hidden sm:flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col gap-3 items-end mb-2"
              >
                {actions.map((action, idx) => (
                  <motion.a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={action.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
                  >
                    <span className="glass-dark px-3 py-1.5 rounded-lg text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none md:pointer-events-auto shadow-lg hidden sm:block">
                      {action.label}
                    </span>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 ${action.color}`}>
                      <action.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close quick actions" : "Open quick actions"}
            aria-expanded={isOpen}
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isOpen ? "bg-charcoal text-offwhite rotate-45" : "bg-gold text-charcoal hover:bg-[#F0D080]"
            }`}
          >
            <Plus className="w-6 h-6" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
