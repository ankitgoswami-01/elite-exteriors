"use client";

import Link from "next/link";
import { Award, ShieldCheck, HeartHandshake, Users } from "lucide-react";

export default function WhyChooseSection() {
  return (
    <section className="py-40 bg-[#f3f3f3] relative">
      <div className="max-w-7xl mx-auto px-4 text-center relative">

        <h2 className="text-4xl font-bold text-gray-800 mb-45">
          Why Choose Us
        </h2>

        <div className="relative flex justify-center items-center">

          {/* ================= CIRCLE ================= */}
          <div className="relative w-[420px] h-[420px]">

            <div className="absolute inset-0 rounded-full 
              bg-[conic-gradient(#6b8e23_0deg_90deg,#c4a000_90deg_180deg,#4f6228_180deg_270deg,#b59a00_270deg_360deg)]">
            </div>

            <div className="absolute inset-[80px] bg-white rounded-full 
              shadow-xl flex items-center justify-center z-10">
              <h3 className="text-2xl font-semibold text-gray-800 text-center">
                Why Choose Us
              </h3>
            </div>

            {/* ===== ICONS WITH LINKS ===== */}

            {/* TOP */}
            <Link href="/why-choose/secure-care">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white z-20 cursor-pointer">
                <ShieldCheck size={34} />
              </div>
            </Link>

            {/* RIGHT */}
            <Link href="/why-choose/satisfaction">
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white z-20 cursor-pointer">
                <Award size={34} />
              </div>
            </Link>

            {/* BOTTOM */}
            <Link href="/why-choose/healing-journey">
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white z-20 cursor-pointer">
                <HeartHandshake size={34} />
              </div>
            </Link>

            {/* LEFT */}
            <Link href="/why-choose/professionals">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white z-20 cursor-pointer">
                <Users size={34} />
              </div>
            </Link>

          </div>
        </div>

        {/* ================= DESKTOP TEXT ================= */}

        <div className="hidden lg:block">

          {/* LEFT */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 max-w-xs text-right">
            <Link href="/why-choose/professionals">
              <div className="cursor-pointer mt-[211px]">
                <h4 className="font-semibold text-lg text-gray-800">
                  Top-Rated Professionals
                </h4>
                <p className="text-gray-600 text-sm mt-2">
                  Recognized as one of the leading trauma-informed care providers.
                </p>
              </div>
            </Link>
          </div>

          {/* RIGHT */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 max-w-xs text-left">
            <Link href="/why-choose/satisfaction">
              <div className="cursor-pointer mt-[211px] ">
                <h4 className="font-semibold text-lg text-gray-800">
                  Satisfaction Guaranteed
                </h4>
                <p className="text-gray-600 text-sm mt-2">
                  Ensuring every client feels supported and empowered.
                </p>
              </div>
            </Link>
          </div>

          {/* BOTTOM */}
          <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 max-w-xs text-center">
            <Link href="/why-choose/healing-journey">
              <div className="cursor-pointer">
                <h4 className="font-semibold text-lg text-gray-800">
                  Passionate Healing Journey
                </h4>
                <p className="text-gray-600 text-sm mt-2">
                  Helping individuals rebuild confidence and transform lives.
                </p>
              </div>
            </Link>
          </div>

          {/* TOP TEXT (NEW ADDED) */}
       <div className="absolute top-[120px] left-1/2 -translate-x-1/2 max-w-xs text-center z-50">
  <Link 
    href="/why-choose/secure-care"
    className="block cursor-pointer"
  >
    <h4 className="font-semibold text-lg text-gray-800">
      Secure & Trauma Care
    </h4>
    <p className="text-gray-600 text-sm mt-2">
      Providing safe and confidential trauma-informed services.
    </p>
  </Link>
</div>


        </div>

        {/* ================= MOBILE VERSION FIXED ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-24 lg:hidden">

          <Link href="/why-choose/professionals">
            <div className="bg-white p-6 rounded-xl shadow-md cursor-pointer">
              <h4 className="font-semibold">Top-Rated Professionals</h4>
            </div>
          </Link>

          <Link href="/why-choose/secure-care">
            <div className="bg-white p-6 rounded-xl shadow-md cursor-pointer">
              <h4 className="font-semibold">Secure & Trauma Care</h4>
            </div>
          </Link>

          <Link href="/why-choose/healing-journey">
            <div className="bg-white p-6 rounded-xl shadow-md cursor-pointer">
              <h4 className="font-semibold">Healing Journey</h4>
            </div>
          </Link>

          <Link href="/why-choose/satisfaction">
            <div className="bg-white p-6 rounded-xl shadow-md cursor-pointer">
              <h4 className="font-semibold">Satisfaction Guaranteed</h4>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
