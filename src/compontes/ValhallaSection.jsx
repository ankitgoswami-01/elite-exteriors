"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ValhallaSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-white overflow-hidden">

      {/* Background */}
      <Image
        src="/images/wallpaper hd stock.jpeg"
        alt="Valhalla Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-4 w-full">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-widest mb-10">
          VALHALLA EXPERIENCES
        </h1>

        {/* Circle */}
        <div
          className="relative mx-auto 
          w-[260px] h-[260px] 
          sm:w-[300px] sm:h-[300px]
          md:w-[380px] md:h-[380px] 
          lg:w-[450px] lg:h-[450px]"
        >
          {/* Circle Background */}
          <div className="absolute inset-0 rounded-full bg-black/70 backdrop-blur-md border border-yellow-600"></div>

          {/* 🔹 MOBILE LAYOUT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:hidden text-center px-4">
            
            <Link href="/valkyrie/journey">
              <div className="text-yellow-500 font-semibold text-sm">
                JOURNEY TO VALHALLA
              </div>
              <div className="text-xs text-gray-300">
                A Couple's Experience
              </div>
            </Link>

            <Link href="/valkyrie/odins-hall">
              <div className="text-yellow-500 font-semibold text-sm">
                ODIN'S HALL
              </div>
              <div className="text-xs text-gray-300">
                A Men's Experience
              </div>
            </Link>

            <Link href="/valkyrie/valkyrie">
              <div className="text-yellow-500 font-semibold text-sm">
                VALHALLA'S VALKYRIE
              </div>
              <div className="text-xs text-gray-300">
                A Women's Experience
              </div>
            </Link>
          </div>

          {/* 🔹 DESKTOP LAYOUT */}
          <div className="hidden md:block">
            {/* Top */}
            <Link
              href="/valkyrie/journey"
              className="absolute top-10 left-1/2 -translate-x-1/2 text-center group"
            >
              <div className="text-yellow-500 text-sm md:text-base font-semibold group-hover:scale-105 transition">
                JOURNEY TO VALHALLA
              </div>
              <div className="text-xs mt-1 text-gray-300">
                A Couple's Experience
              </div>
            </Link>

            {/* Bottom Left */}
            <Link
              href="/valkyrie/odins-hall"
              className="absolute bottom-14 left-8 text-center group"
            >
              <div className="text-yellow-500 text-sm md:text-base font-semibold group-hover:scale-105 transition">
                ODIN'S HALL
              </div>
              <div className="text-xs mt-1 text-gray-300">
                A Men's Experience
              </div>
            </Link>

            {/* Bottom Right */}
            <Link
              href="/valkyrie/valkyrie"
              className="absolute bottom-14 right-8 text-center group"
            >
              <div className="text-yellow-500 text-sm md:text-base font-semibold group-hover:scale-105 transition">
                VALHALLA'S VALKYRIE
              </div>
              <div className="text-xs mt-1 text-gray-300">
                A Women's Experience
              </div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
