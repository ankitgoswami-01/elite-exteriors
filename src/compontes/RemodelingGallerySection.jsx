"use client";

import { useState } from "react";
import Image from "next/image";

export default function RemodelingGallerySection() {
 const data = [
  {
    title: "Bathrooms",
    image: "/images/bathroom.jpg",
    description:
      "Our bathroom remodeling services transform outdated spaces into luxurious, spa-inspired retreats. From custom vanities and premium countertops to modern walk-in showers, soaking tubs, and elegant tile work, we focus on comfort, durability, and style. We carefully plan lighting, ventilation, plumbing upgrades, and smart storage solutions to ensure functionality meets beauty. Whether you prefer a contemporary, classic, or minimalist design, we create bathrooms that enhance your daily routine and increase your home's overall value.",
  },
  {
    title: "Kitchens",
    image: "/images/kitchen.jpg",
    description:
      "We design and build custom kitchens that combine functionality, efficiency, and timeless aesthetics. Our kitchen remodeling services include high-quality cabinetry, stylish backsplashes, quartz or granite countertops, modern appliances, and intelligent storage systems. We optimize layout and workflow to create a seamless cooking and gathering space for your family. Whether it’s a complete renovation or a modern upgrade, our kitchen solutions are built to elevate both comfort and property value.",
  },
  {
    title: "Built-Ins",
    image: "/images/living.jpg",
    description:
      "Our custom built-ins are crafted to maximize space while enhancing your home's architectural character. From elegant shelving units and entertainment centers to functional storage walls and decorative cabinetry, we design built-ins that blend seamlessly with your interior style. Each project is tailored to your needs, ensuring durability, practicality, and aesthetic appeal. Built-ins not only improve organization but also add a refined, custom-designed touch to any living space.",
  },
  {
    title: "Closets",
    image: "/images/closet.avif",
    description:
      "Our closet remodeling solutions are designed to bring order, accessibility, and elegance to your storage spaces. We create custom walk-in and reach-in closets with adjustable shelving, soft-close drawers, shoe racks, hanging systems, and smart organizational features. Every detail is carefully planned to maximize space and improve daily convenience. With premium materials and thoughtful design, we turn cluttered closets into organized, visually appealing storage systems.",
  },
  {
    title: "Home Office",
    image: "/images/home office.jpg",
    description:
      "We design modern home offices that promote productivity, focus, and comfort. Our solutions include custom desks, built-in storage, ergonomic layouts, optimized lighting, and sound-conscious designs. Whether you need a compact workspace or a full executive-style office, we create an environment tailored to your workflow and aesthetic preferences. A professionally designed home office enhances efficiency while maintaining harmony with your home’s overall interior design.",
  },
];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* SEO Heading */}
        <header className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our Remodeling Services
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore our premium renovation services tailored for modern homes.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 border-b border-gray-300 pb-4 mb-10">
          {data.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-2 text-sm md:text-base font-medium transition-all duration-300 border-b-2  cursor-pointer ${
                activeIndex === index
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-black hover:border-gray-400"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Image Full Width */}
        <div className="relative w-full h-[300px] md:h-[500px] rounded-xl overflow-hidden shadow-xl group transition-all duration-500 cursor-pointer">
          <Image
            key={activeIndex}
            src={data[activeIndex].image}
            alt={`${data[activeIndex].title} remodeling service`}
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Fade Overlay Animation */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>
        </div>

        {/* Content Below Image */}
        <div className="mt-10 text-center max-w-3xl mx-auto transition-all duration-500 animate-fadeIn">
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">
            {data[activeIndex].title}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {data[activeIndex].description}
          </p>
        </div>

      </div>
    </section>
  );
}
