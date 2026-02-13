"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function BeforeAfterGallery() {
 const data = [
  { before: "/images/closet.avif", after: "/images/closet.avif" },
  { before: "/images/beautiful hd wallpaper.jpg", after: "/images/beautiful hd wallpaper.jpg" },
  { before: "/images/wallpaper hd stock.jpeg", after: "/images/wallpaper hd stock.jpeg" },
  { before: "/images/best free hd  stock.jpg", after: "/images/best free hd  stock.jpg" },
    { before: "/images/beautiful hd wallpaper.jpg", after: "/images/beautiful hd wallpaper.jpg" },
  { before: "/images/wallpaper hd stock.jpeg", after: "/images/wallpaper hd stock.jpeg" },

];

  const [current, setCurrent] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  // Responsive Slides
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev >= data.length - slidesPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? data.length - slidesPerView : prev - 1
    );
  };

  return (
    <section className="py-16 bg-gray-100 overflow-hidden demo">
      <div className="max-w-7xl mx-auto px-4 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Before & After Projects
        </h2>
        <p className="text-gray-600 mt-3">
          See the transformation of our renovation work.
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
          {data.map((item, index) => (
            <div
              key={index}
              style={{ flex: `0 0 ${100 / slidesPerView}%` }}
              className="px-3"
            >
              <BeforeAfter before={item.before} after={item.after} />
            </div>
          ))}
        </div>

        {/* Prev */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full"
        >
          ❮
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full"
        >
          ❯
        </button>
      </div>
    </section>
  );
}

function BeforeAfter({ before, after }) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const handleMove = (e) => {
    if (!dragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x =
      e.type === "touchmove"
        ? e.touches[0].clientX - rect.left
        : e.clientX - rect.left;

    const percent = (x / rect.width) * 100;
    if (percent >= 0 && percent <= 100) {
      setPosition(percent);
    }
  };

  return (
    <div
      className="relative w-full h-[250px] md:h-[300px] lg:h-[320px] overflow-hidden rounded-xl shadow-lg select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onMouseUp={() => setDragging(false)}
      onTouchEnd={() => setDragging(false)}
    >
      {/* After Image */}
      <Image src={after} alt="After" fill className="object-cover" />

      {/* Before Image */}
      <div
        className="absolute top-0 left-0 h-full overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <Image src={before} alt="Before" fill className="object-cover opacity-70" />
      </div>

      {/* Labels (Same UI) */}
      <span className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded">
        Before
      </span>
      <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded">
        After
      </span>

      {/* Divider */}
      <div
        className="absolute top-0 h-full w-[2px] bg-white"
        style={{ left: `${position}%` }}
      >
        <div
          onMouseDown={() => setDragging(true)}
          onTouchStart={() => setDragging(true)}
          className="absolute top-1/2 -translate-y-1/2 -left-4 w-8 h-8 bg-white border-2 border-black rounded-full cursor-ew-resize flex items-center justify-center shadow-md"
        >
          ⇆
        </div>
      </div>
    </div>
  );
}
