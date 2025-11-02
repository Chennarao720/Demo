import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  {
    title: "Topwear",
    items: [
      "T-Shirts",
      "Casual Shirts",
      "Formal Shirts",
      "Sweatshirts",
      "Sweaters",
      "Jackets",
      "Blazers & Coats",
      "Suits",
      "Rain Jackets",
    ],
  },
  {
    title: "Indian & Festive Wear",
    items: ["Kurtas & Kurta Sets", "Sherwanis", "Nehru Jackets", "Dhotis"],
  },
  {
    title: "Bottomwear",
    items: [
      "Jeans",
      "Casual Trousers",
      "Formal Trousers",
      "Shorts",
      "Track Pants & Joggers",
    ],
    subSections: [
      {
        title: "Innerwear & Sleepwear",
        items: [
          "Briefs & Trunks",
          "Boxers",
          "Vests",
          "Sleepwear & Loungewear",
          "Thermals",
        ],
      },
      { title: "Plus Size", items: [] },
    ],
  },
  {
    title: "Footwear",
    items: [
      "Casual Shoes",
      "Sports Shoes",
      "Formal Shoes",
      "Sneakers",
      "Sandals & Floaters",
      "Flip Flops",
      "Socks",
    ],
    subSections: [
      { title: "Personal Care & Grooming", items: [] },
      { title: "Sunglasses & Frames", items: [] },
      { title: "Watches", items: [] },
    ],
  },
  {
    title: "Fashion Accessories",
    items: [
      "Wallets",
      "Belts",
      "Perfumes & Body Mists",
      "Trimmers",
      "Deodorants",
      "Ties, Cufflinks & Pocket Squares",
      "Accessory Gift Sets",
      "Caps & Hats",
      "Mufflers, Scarves & Gloves",
      "Phone Cases",
      "Rings & Wristwear",
      "Helmets",
    ],
    subSections: [
      { title: "Bags & Backpacks", items: [] },
      { title: "Luggages & Trolleys", items: [] },
    ],
  },
];

export default function AnimatedMenMenu() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover Button */}
      <button className="px-4 py-2 font-semibold text-White hover:text-pink-600 transition">
        Men
      </button>

      {/* Animated Dropdown */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 top-full transform -translate-x-1/2 mt-2 bg-white shadow-lg border rounded-lg py-6 px-10 w-[70vw] max-w-5xl z-50"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {categories.map((section, index) => (
                <div key={index}>
                  {/* Main Section */}
                  <h2 className="text-pink-600 font-semibold text-sm mb-2">
                    {section.title}
                  </h2>
                  <ul className="space-y-1 mb-3">
                    {section.items.map((item, i) => (
                      <li
                        key={i}
                        className="text-gray-700 text-sm hover:text-pink-500 cursor-pointer transition-colors"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Sub Sections */}
                  {section.subSections &&
                    section.subSections.map((sub, j) => (
                      <div key={j} className="mt-3">
                        <h3 className="text-pink-600 font-semibold text-sm mb-1">
                          {sub.title}
                        </h3>
                        <ul className="space-y-1">
                          {sub.items.map((subItem, k) => (
                            <li
                              key={k}
                              className="text-gray-700 text-sm hover:text-pink-500 cursor-pointer transition-colors"
                            >
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
