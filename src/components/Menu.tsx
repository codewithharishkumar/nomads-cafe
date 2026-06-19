"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Coffee, Pizza, Croissant, CakeSlice, CupSoda, Heart } from "lucide-react";

const menuCategories = [
  "Noodles",
  "Pasta",
  "Rice",
  "Mocktails",
  "Shakes",
  "Brownies",
  "Special Combos",
];

const menuData: Record<string, { name: string; desc: string; price: number }[]> = {
  "Noodles": [
    { name: "Hakka Noodles", desc: "Classic Indo-Chinese stir-fried noodles with fresh vegetables", price: 149 },
    { name: "Schezwan Noodles", desc: "Spicy Schezwan sauce tossed noodles with crunchy veggies", price: 169 },
    { name: "Singapore Noodles", desc: "Aromatic curry-flavored rice noodles with bell peppers", price: 179 },
    { name: "Thai Peanut Noodles", desc: "Creamy peanut sauce noodles with Asian herbs", price: 189 },
    { name: "Burnt Garlic Noodles", desc: "Smoky garlic-infused noodles with mushrooms", price: 169 },
  ],
  "Pasta": [
    { name: "Classic Alfredo", desc: "Creamy white sauce pasta with herbs and parmesan", price: 199 },
    { name: "Arrabiata Penne", desc: "Spicy tomato basil sauce with penne pasta", price: 189 },
    { name: "Pink Sauce Pasta", desc: "A blend of creamy and tangy sauces with fusilli", price: 209 },
    { name: "Mac & Cheese", desc: "Cheesy baked macaroni with a golden crust", price: 229 },
    { name: "Pesto Pasta", desc: "Fresh basil pesto with pine nuts and olive oil", price: 219 },
  ],
  "Rice": [
    { name: "Fried Rice", desc: "Classic vegetable fried rice with soy sauce", price: 149 },
    { name: "Schezwan Fried Rice", desc: "Fiery Schezwan-style fried rice", price: 169 },
    { name: "Mexican Rice Bowl", desc: "Spiced rice with beans, salsa, and guacamole", price: 199 },
    { name: "Teriyaki Rice Bowl", desc: "Sweet teriyaki glazed veggies over steamed rice", price: 209 },
    { name: "Burnt Garlic Rice", desc: "Smoky garlic rice with crispy vegetables", price: 169 },
  ],
  "Mocktails": [
    { name: "Blue Lagoon", desc: "A refreshing blue curaçao mint cooler", price: 149 },
    { name: "Virgin Mojito", desc: "Classic lime and mint with soda", price: 129 },
    { name: "Mango Tango", desc: "Fresh mango blended with tropical flavors", price: 159 },
    { name: "Passion Fruit Fizz", desc: "Tangy passion fruit with sparkling soda", price: 159 },
    { name: "Watermelon Breeze", desc: "Chilled watermelon juice with a hint of lime", price: 139 },
  ],
  "Shakes": [
    { name: "Oreo Shake", desc: "Crushed Oreo cookies blended with vanilla ice cream", price: 179 },
    { name: "Nutella Shake", desc: "Rich Nutella and chocolate ice cream blend", price: 199 },
    { name: "Biscoff Shake", desc: "Caramelized Biscoff cookies with creamy milk", price: 199 },
    { name: "Cold Coffee", desc: "Classic cold coffee with ice cream and cream", price: 149 },
    { name: "Strawberry Shake", desc: "Fresh strawberries with vanilla ice cream", price: 169 },
  ],
  "Brownies": [
    { name: "Classic Chocolate Brownie", desc: "Dense, fudgy chocolate brownie", price: 129 },
    { name: "Walnut Brownie", desc: "Chocolate brownie loaded with crunchy walnuts", price: 149 },
    { name: "Red Velvet Brownie", desc: "Velvety red cocoa brownie with cream cheese", price: 159 },
    { name: "Brownie Sundae", desc: "Warm brownie topped with ice cream and sauce", price: 199 },
    { name: "Nutella Brownie", desc: "Gooey Nutella-filled chocolate brownie", price: 169 },
  ],
  "Special Combos": [
    { name: "Explorer Combo", desc: "Any pasta + mocktail + brownie", price: 399 },
    { name: "Wanderlust Combo", desc: "Any noodles + shake + brownie", price: 379 },
    { name: "Nomad's Feast", desc: "Any 2 mains + 2 mocktails + brownie", price: 699 },
    { name: "Date Night Combo", desc: "2 pastas + 2 shakes + brownie sundae", price: 749 },
    { name: "Party Pack (4 pax)", desc: "4 mains + 4 drinks + 4 brownies", price: 1499 },
  ],
};

const categoryStyles: Record<string, { gradient: string; icon: any }> = {
  "Noodles": { gradient: "from-[#3E6B61] to-[#2D5249]", icon: Utensils },
  "Pasta": { gradient: "from-[#D97B4F] to-[#E5B85A]", icon: Pizza },
  "Rice": { gradient: "from-[#E5B85A] to-[#D97B4F]", icon: Croissant }, // Using Croissant as generic food
  "Mocktails": { gradient: "from-[#5A8A7F] to-[#3E6B61]", icon: CupSoda },
  "Shakes": { gradient: "from-[#E89B75] to-[#D97B4F]", icon: Coffee },
  "Brownies": { gradient: "from-[#4A4A4A] to-[#2D2D2D]", icon: CakeSlice },
  "Special Combos": { gradient: "from-[#3E6B61] to-[#E5B85A]", icon: Heart },
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuCategories[0]);

  return (
    <section id="menu" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-4xl md:text-5xl text-charcoal mb-4"
          >
            Our Menu
          </motion.h2>
          <div className="section-divider mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-charcoal-light text-lg max-w-2xl"
          >
            A world of flavors, crafted for you.
          </motion.p>
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto hide-scrollbar justify-start lg:justify-center gap-2 mb-12 pb-4">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`menu-tab flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${activeTab === category ? "active" : ""}`}
            >
              {activeTab === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-forest rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuData[activeTab].map((item, idx) => {
                const style = categoryStyles[activeTab];
                const Icon = style.icon;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
                  >
                    {/* Placeholder Image Area */}
                    <div className={`h-48 w-full bg-gradient-to-br ${style.gradient} flex items-center justify-center relative overflow-hidden`}>
                      <Icon className="w-16 h-16 text-white/30 transform group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-heading text-xl font-bold text-charcoal">
                          {item.name}
                        </h3>
                        <span className="text-gold font-bold text-lg whitespace-nowrap ml-4">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-charcoal-light text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
