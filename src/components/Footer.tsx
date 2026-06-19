"use client";

import { Compass, ArrowUp, Camera, Users, Mail, MessageCircle } from "lucide-react";
import { businessLinks } from "@/config/links";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-charcoal text-offwhite relative pt-20 pb-10 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col items-start md:col-span-1">
            <div className="flex items-center gap-2 text-gold mb-4">
              <Compass className="w-8 h-8" />
              <span className="font-heading text-2xl tracking-wider font-bold">THE NOMADS</span>
            </div>
            <p className="text-cream italic mb-4 font-heading text-lg">
              "Let Your Taste Buds Travel"
            </p>
            <p className="text-offwhite/70 leading-relaxed text-sm">
              Central India's First Travel-Themed Café. Every meal is a journey across flavors from around the world.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-heading text-gold text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Gallery', 'Celebrations', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                    className="text-offwhite/80 hover:text-gold transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-heading text-gold text-xl font-semibold mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-offwhite/80">
              <p className="hover:text-gold transition-colors">
                <a href="tel:+917067891055">+91 70678 91055</a>
              </p>
              <p className="hover:text-gold transition-colors">
                <a href="tel:+919691595285">+91 96915 95285</a>
              </p>
              <p className="leading-relaxed pt-2 border-t border-offwhite/10">
                Barfani Complex, Junwani Mall Road,<br />
                Bhilai, Chhattisgarh 490023
              </p>
              <p className="pt-2">11:00 AM – 11:00 PM</p>
            </div>
          </div>
          
          {/* Social Media Column */}
          <div>
            <h4 className="font-heading text-gold text-xl font-semibold mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href={businessLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram" className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-gold hover:text-charcoal transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={businessLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook" className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-gold hover:text-charcoal transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <Users className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={businessLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp" className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-gold hover:text-charcoal transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={businessLinks.email} aria-label="Send us an email" className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-gold hover:text-charcoal transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-offwhite/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-offwhite/50 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} The Nomads Café. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-all border border-gold/30 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
