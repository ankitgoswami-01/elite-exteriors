"use client";

import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, HeartHandshake, Users } from "lucide-react";

export default function WhyChooseSection() {
  const data = [
    {
      title: "Top-Rated Professionals",
      description:
        "Recognized as one of the leading trauma-informed care providers.",
      icon: <Award size={40} />,
      link: "/why-choose/professionals",
    },
    {
      title: "Best Trauma & Empowerment Care",
      description:
        "Professional, compassionate support focused on healing and growth.",
      icon: <ShieldCheck size={40} />,
      link: "/why-choose/trauma-care",
    },
    {
      title: "Passionate Healing Journey",
      description:
        "We help individuals rebuild confidence and transform their lives.",
      icon: <HeartHandshake size={40} />,
      link: "/why-choose/healing-journey",
    },
    {
      title: "Satisfaction Guaranteed",
      description:
        "We ensure every client feels supported and empowered.",
      icon: <Users size={40} />,
      link: "/why-choose/satisfaction",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Us
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            We are committed to delivering trusted care, expert support,
            and transformative experiences.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((item, index) => (
            <Link key={index} href={item.link}>
              <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition duration-300 hover:-translate-y-2 cursor-pointer h-full">
                
                <div className="flex justify-center items-center mb-4 text-green-600">
                  {item.icon}
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.description}
                </p>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
