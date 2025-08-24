"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 text-white shadow-lg">
      <div className="flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <h1 className="text-2xl font-bold">🎧 Music Vibe</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 text-lg">
          <Link href="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
          <Link href="/recommender" className="hover:text-yellow-300 transition">
            Recommender
          </Link>
          <Link href="/songs" className="hover:text-yellow-300 transition">
            Songs
          </Link>
          <Link href="/about" className="hover:text-yellow-300 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button (☰ / ✖) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown Menu with animation */}
      <div
        className={`md:hidden flex flex-col pl-5 gap-4 bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 py-6 transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link href="/" className="hover:text-yellow-300 transition">
          Home
        </Link>
        <Link href="/recommender" className="hover:text-yellow-300 transition">
          Recommender
        </Link>
        <Link href="/songs" className="hover:text-yellow-300 transition">
          Songs
        </Link>
        <Link href="/about" className="hover:text-yellow-300 transition">
          About
        </Link>
        <Link href="/contact" className="hover:text-yellow-300 transition">
          Contact
        </Link>
      </div>
    </nav>
  );
}
