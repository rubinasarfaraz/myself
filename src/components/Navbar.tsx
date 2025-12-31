"use client";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-center items-center gap-10 py-4 text-lg font-medium">

        <Link href="/" className="text-purple-300 hover:text-yellow-400 transition">
          Home
        </Link>

        <Link href="/about" className="text-purple-300 hover:text-yellow-400 transition">
          About
        </Link>

         <Link
          href="/contact"
          className="bg-yellow-400 text-purple-900 px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition shadow-md"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
