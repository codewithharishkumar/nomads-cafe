"use client";

import { Phone, MessageCircle, ShoppingBag, MapPin } from "lucide-react";
import { businessLinks } from "@/config/links";

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 bg-charcoal text-offwhite border-t border-gold/30 sm:hidden pb-safe">
      <div className="flex justify-between items-center px-2 py-3">
        <a 
          href="tel:+917067891055" 
          aria-label="Call us"
          className="flex flex-col items-center justify-center w-1/4 gap-1 text-offwhite hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Call</span>
        </a>
        
        <a 
          href={businessLinks.whatsapp} 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="Contact us on WhatsApp"
          className="flex flex-col items-center justify-center w-1/4 gap-1 text-[#25D366] hover:text-[#1DA851] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] uppercase font-bold tracking-wider">WhatsApp</span>
        </a>

        <a 
          href={businessLinks.zomato} 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="Order online on Zomato"
          className="flex flex-col items-center justify-center w-1/4 gap-1 text-[#E23744] hover:text-[#C92934] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded"
        >
          <ShoppingBag className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Order</span>
        </a>

        <a 
          href={businessLinks.maps} 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="Open maps"
          className="flex flex-col items-center justify-center w-1/4 gap-1 text-gold hover:text-gold-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          <MapPin className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Maps</span>
        </a>
      </div>
    </div>
  );
}
