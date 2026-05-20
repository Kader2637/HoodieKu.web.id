"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/about" },
    { name: "Koleksi", path: "/collections" },
    { name: "Bahan", path: "/material" },
    { name: "Ukuran", path: "/size-guide" },
    { name: "Hoodie-Lab", path: "/hoodie-lab", highlight: true },
    { name: "Testimoni", path: "/testimonials" },
    { name: "Kontak", path: "/contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-zinc-200/50 py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight text-zinc-900">
          <span className="text-amber-600">H</span>oodie ku<span className="text-amber-600">.</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`font-semibold text-sm px-4 py-2 rounded-lg transition-all duration-200 relative ${
                      isActive 
                        ? "text-amber-600 bg-amber-50/50" 
                        : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/50"
                    } ${link.highlight ? "text-amber-600 font-bold" : ""}`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span 
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-amber-600"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/hoodie-lab" 
            className="hidden sm:inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider text-amber-600 border border-amber-500/30 hover:border-amber-600 hover:bg-amber-50 px-4 py-2 rounded-lg transition-all duration-200"
          >
            Desain Sekarang
          </Link>
          
          {/* Mobile Toggle Button */}
          <button
            className="lg:hidden flex flex-col justify-between w-6 height-[18px] bg-transparent border-none cursor-pointer group"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`w-full h-0.5 bg-zinc-800 rounded-sm transition-all duration-300 ${isOpen ? "transform translateY-[8px] rotate-45" : ""}`}></span>
            <span className={`w-full h-0.5 bg-zinc-800 rounded-sm transition-all duration-300 my-1 ${isOpen ? "opacity-0" : ""}`}></span>
            <span className={`w-full h-0.5 bg-zinc-800 rounded-sm transition-all duration-300 ${isOpen ? "transform -translateY-[8px] -rotate-45" : ""}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-200 shadow-xl py-6 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-3 items-center">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <li key={link.path} className="w-full text-center">
                    <Link
                      href={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`block w-full py-3 rounded-xl font-bold text-base transition-all duration-200 ${
                        isActive 
                          ? "text-amber-600 bg-amber-50" 
                          : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
