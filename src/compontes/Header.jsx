"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white shadow-lg translate-y-0"
          : "bg-transparent translate-y-0"
      }`}
    >
      {/* Top Bar Hide on Scroll */}
      {!isScrolled && (
        <div className="bg-black text-white text-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">
            <span>Financing</span>

            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-2">
                <Phone size={14} />
                <span>Twin Cities 651-439-1760</span>
              </div>

              <div className="hidden md:flex items-center gap-2">
                <Phone size={14} />
                <span>Detroit Lakes 218-849-6675</span>
              </div>

              <Link
                href="/contact"
                className="bg-yellow-400 text-black px-4 py-1 font-medium hover:bg-yellow-300 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <div className="transition-all duration-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
          
          {/* Logo */}
          <Link href="/" className="text-xl font-bold">
            CompanyLogo
          </Link>

          {/* Desktop Menu (Hide When Scrolled) */}
          {!isScrolled && (
            <nav className="hidden lg:flex gap-8 font-medium text-gray-700">
              <Link href="/">Home</Link>
              <Link href="/roofing">Roofing</Link>
              <Link href="/siding">Siding</Link>
              <Link href="/windows">Windows</Link>
              <Link href="/doors">Doors</Link>
              <Link href="/storm-restoration">Storm Restoration</Link>
              <Link href="/projects">Our Latest Projects</Link>
              <Link href="/about">About Us</Link>
            </nav>
          )}

          {/* Toggle Button (Show On Scroll OR Mobile) */}
          <button
            className={`text-2xl ${
              isScrolled ? "block" : "lg:hidden block"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Slide Down Menu */}
        {isOpen && (
          <div className="bg-white shadow-lg border-t animate-slideDown">
            <div className="flex flex-col gap-4 px-6 py-6 font-medium">
              <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/roofing" onClick={() => setIsOpen(false)}>Roofing</Link>
              <Link href="/siding" onClick={() => setIsOpen(false)}>Siding</Link>
              <Link href="/windows" onClick={() => setIsOpen(false)}>Windows</Link>
              <Link href="/doors" onClick={() => setIsOpen(false)}>Doors</Link>
              <Link href="/storm-restoration" onClick={() => setIsOpen(false)}>
                Storm Restoration
              </Link>
              <Link href="/projects" onClick={() => setIsOpen(false)}>
                Our Latest Projects
              </Link>
              <Link href="/about" onClick={() => setIsOpen(false)}>
                About Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
