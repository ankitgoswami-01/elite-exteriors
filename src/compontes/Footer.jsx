import React from "react";
import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 mt-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              CompanyLogo
            </h2>
            <p className="text-sm leading-relaxed">
              Professional roofing, siding, windows, and storm restoration
              services. We deliver high-quality exterior solutions built to
              protect your home and investment.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <p>📞 Twin Cities 651-439-1760</p>
              <p>📞 Detroit Lakes 218-849-6675</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/roofing" className="hover:text-yellow-400 transition">Roofing</Link></li>
              <li><Link href="/siding" className="hover:text-yellow-400 transition">Siding</Link></li>
              <li><Link href="/windows" className="hover:text-yellow-400 transition">Windows</Link></li>
              <li><Link href="/doors" className="hover:text-yellow-400 transition">Doors</Link></li>
              <li><Link href="/storm-restoration" className="hover:text-yellow-400 transition">Storm Restoration</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-yellow-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-yellow-400 transition">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-yellow-400 transition">Our Projects</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
              <li><Link href="/financing" className="hover:text-yellow-400 transition">Financing</Link></li>
            </ul>
          </div>

          {/* Call To Action */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Get a Free Estimate
            </h3>
            <p className="text-sm mb-5">
              Need roofing or exterior services? Contact our team today for a
              free consultation and estimate.
            </p>

            <Link
              href="/contact"
              className="inline-block bg-yellow-400 text-black px-6 py-3 font-medium hover:bg-yellow-300 transition"
            >
              Contact Us
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} CompanyLogo. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-yellow-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-yellow-400">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
