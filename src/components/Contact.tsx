"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Camera, Clock, Mail, Users, MessageCircle, ShoppingBag, ExternalLink } from "lucide-react";
import { businessLinks } from "@/config/links";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-charcoal mb-4"
          >
            Find Us
          </motion.h2>
          <div className="section-divider"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10"
          >
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-full bg-forest text-offwhite flex items-center justify-center flex-shrink-0 shadow-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-charcoal mb-2">Location</h3>
                <p className="text-charcoal-light leading-relaxed text-lg">
                  Shop No. 76/B, Barfani Complex,<br />
                  Junwani Mall Road,<br />
                  In Front of Ten11 Café,<br />
                  Kohka Housing Board,<br />
                  Bhilai, Chhattisgarh 490023
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-forest text-offwhite flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-charcoal mb-2">Phone</h3>
                  <p className="text-charcoal-light mb-1 hover:text-forest transition-colors">
                    <a href="tel:+917067891055">+91 70678 91055</a>
                  </p>
                  <p className="text-charcoal-light hover:text-forest transition-colors">
                    <a href="tel:+919691595285">+91 96915 95285</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-forest text-offwhite flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-charcoal mb-2">Hours</h3>
                  <p className="text-charcoal-light">
                    11:00 AM – 11:00 PM<br />
                    (Open Daily)
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div>
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-6">Quick Actions</h3>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+917067891055" className="flex items-center gap-2 bg-charcoal text-offwhite px-5 py-3 rounded-xl hover:bg-forest transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call Now
                </a>
                <a href={businessLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-xl hover:bg-[#1DA851] transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
                <a href={businessLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 text-white px-5 py-3 rounded-xl hover:opacity-90 transition-opacity font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500">
                  <Camera className="w-4 h-4" aria-hidden="true" /> Instagram
                </a>
                <a href={businessLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1877F2] text-white px-5 py-3 rounded-xl hover:bg-[#0C5DC7] transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]">
                  <Users className="w-4 h-4" aria-hidden="true" /> Facebook
                </a>
                <a href={businessLinks.email} className="flex items-center gap-2 bg-coral text-white px-5 py-3 rounded-xl hover:bg-coral-dark transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
                  <Mail className="w-4 h-4" aria-hidden="true" /> Email
                </a>
                <a href={businessLinks.maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gold text-charcoal px-5 py-3 rounded-xl hover:bg-gold-dark transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                  <MapPin className="w-4 h-4" aria-hidden="true" /> Open Maps
                </a>
                <a href={businessLinks.zomato} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#E23744] text-white px-5 py-3 rounded-xl hover:bg-[#C92934] transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744]">
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" /> Order on Zomato
                </a>
              </div>
            </div>
            
          </motion.div>

          {/* Map Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[500px] lg:h-full rounded-2xl overflow-hidden shadow-2xl relative"
          >
            <iframe 
              title="Google Maps Location for The Nomads Cafe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.927!2d81.38!3d21.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI0LjAiTiA4McKwMjInNDguMCJF!5e0!3m2!1sen!2sin!4v1" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
