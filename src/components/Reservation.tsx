"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Clock, MapPin, Compass } from "lucide-react";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "19:00",
    requests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const msg = `Hi Nomads Café! I would like to reserve a table.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nGuests: ${formData.guests}\nDate: ${formData.date}\nTime: ${formData.time}\nSpecial Requests: ${formData.requests || "None"}`;
    
    window.open(`https://wa.me/917067891055?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Generate time slots (11:00 AM to 10:30 PM)
  const timeSlots = [];
  for (let h = 11; h <= 22; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 22 && m > 30) continue; // Last order at 10:30
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hour = h % 12 || 12;
      const min = m === 0 ? '00' : '30';
      const val = `${h.toString().padStart(2, '0')}:${min}`;
      timeSlots.push({ val, label: `${hour}:${min} ${ampm}` });
    }
  }

  return (
    <section id="reservation" className="py-24 bg-offwhite relative overflow-hidden">
      {/* Decorative Compass */}
      <Compass className="absolute -bottom-20 -right-20 w-96 h-96 text-gold/5 animate-spin-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6 text-gradient-gold pb-2">
              Reserve Your Table
            </h2>
            <p className="text-charcoal-light text-lg mb-12 leading-relaxed max-w-lg">
              Secure your spot at Central India's most unique dining experience. Whether it's a casual dinner or a special celebration, we're ready to make it unforgettable.
            </p>

            <div className="flex flex-col gap-8 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center text-forest flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-light mb-1">Call for instant booking</p>
                  <p className="font-semibold text-charcoal">+91 70678 91055</p>
                  <p className="font-semibold text-charcoal">+91 96915 95285</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center text-forest flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-light mb-1">Operating Hours</p>
                  <p className="font-semibold text-charcoal">Open Daily: 11:00 AM – 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center text-forest flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-light mb-1">Location</p>
                  <p className="font-semibold text-charcoal">Barfani Complex, Junwani Mall Road, Bhilai</p>
                </div>
              </div>
            </div>

            <p className="text-gold font-medium italic mt-4">
              * Or reach us directly on WhatsApp via the form.
            </p>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-10 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 00000 00000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="guests" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Guests</label>
                  <select id="guests" name="guests" value={formData.guests} onChange={handleChange} className="form-input">
                    {[1,2,3,4,5,6,7,8,9,"10+"].map(n => (
                      <option key={n} value={n}>{n} People</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Date</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Time</label>
                  <select id="time" name="time" value={formData.time} onChange={handleChange} className="form-input">
                    {timeSlots.map(slot => (
                      <option key={slot.val} value={slot.val}>{slot.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="requests" className="block text-sm font-semibold text-charcoal mb-2 ml-1">Special Requests (Optional)</label>
                <textarea
                  id="requests"
                  name="requests"
                  rows={3}
                  value={formData.requests}
                  onChange={handleChange}
                  className="form-input resize-none"
                  placeholder="Anniversary, Birthday, window seat preference..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gold text-charcoal py-4 rounded-xl font-bold text-lg hover:shadow-[0_4px_20px_rgba(229,184,90,0.4)] transition-all mt-4"
              >
                Reserve via WhatsApp
              </motion.button>
              
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
