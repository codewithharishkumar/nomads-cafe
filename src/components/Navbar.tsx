"use client";

import { useState, useEffect } from "react";
import { Compass, Menu as MenuIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { businessLinks } from "@/config/links";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Celebrations", href: "#celebrations" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass-dark py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" onClick={(e) => handleNavClick(e, "#home")} className="flex items-center gap-2 text-gold group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded" aria-label="Go to Home">
          <Compass className="w-8 h-8 group-hover:rotate-180 transition-transform duration-700" />
          <span className="font-heading text-2xl tracking-wider font-bold">THE NOMADS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-offwhite hover:text-gold transition-colors text-sm font-medium tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-2 py-1"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href={businessLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-charcoal px-6 py-2 rounded-full font-semibold text-sm hover:shadow-[0_0_15px_rgba(229,184,90,0.4)] hover:bg-[#F0D080] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite"
          >
            Reserve a Table
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <MenuIcon className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-forest z-50 flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2 text-gold">
                <Compass className="w-8 h-8" />
                <span className="font-heading text-2xl font-bold">THE NOMADS</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                aria-label="Close mobile menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex flex-col gap-6 items-center">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-offwhite text-2xl font-heading hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-4 py-2"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * navLinks.length }}
                href={businessLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 bg-gold text-charcoal px-8 py-3 rounded-full font-bold text-lg w-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite"
              >
                Reserve a Table
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
