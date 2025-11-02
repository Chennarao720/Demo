import React from "react";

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
    title: "Sports & Active Wear",
    items: [
      "Sports Shoes",
      "Sports Sandals",
      "Active T-Shirts",
      "Track Pants & Shorts",
      "Tracksuits",
      "Jackets & Sweatshirts",
      "Sports Accessories",
      "Swimwear",
    ],
    subSections: [
      {
        title: "Gadgets",
        items: ["Smart Wearables", "Fitness Gadgets", "Headphones", "Speakers"],
      },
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

export default function MenCategoryMenu() {
  return (
    <div className="w-full bg-white shadow-md border-t border-gray-200 py-6 px-10">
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
    </div>
  );
}
