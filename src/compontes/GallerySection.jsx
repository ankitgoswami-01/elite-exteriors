"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function GallerySection() {
  const images = [
    "/images/freepik hd.avif",
    "/images/wallpaper hd stock.jpeg",
    "/images/folwer picture.jpg",
    "/images/best free hd  stock.jpg",
    "/images/freepik hd.avif",
  ];

  const [current, setCurrent] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  // ✅ Responsive Slides Control
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2); // Tablet
      } else {
        setSlidesPerView(3); // Desktop
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  // ✅ Auto Slide (Fixed)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev >= images.length - slidesPerView ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [slidesPerView, images.length]);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev >= images.length - slidesPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - slidesPerView : prev - 1
    );
  };

  return (
    <section className="py-16 bg-gray-100 overflow-hidden mt-[115px]">
      <div className="max-w-7xl mx-auto px-4 text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our Latest Projects
        </h2>
        <p className="text-gray-600 mt-3">
          Explore our roofing and renovation gallery.
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 overflow-hidden">
        
        {/* Slider Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * (100 / slidesPerView)}%)`,
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              style={{ flex: `0 0 ${100 / slidesPerView}%` }}
              className="px-3"
            >
              <div className="relative h-[250px] md:h-[300px] lg:h-[320px] rounded-xl overflow-hidden shadow-lg group">
                <Image
                  src={img}
                  alt={`Roofing project ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Prev Button */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full cursor-pointer"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full cursor-pointer"
        >
          ❯
        </button>
      </div>
    </section>
  );
}
