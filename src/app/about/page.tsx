"use client";

import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="py-20 bg-zinc-50/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header Block */}
        <motion.div className="text-center max-w-2xl mx-auto mb-16" variants={itemVariants}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            Tentang Kami
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight mb-4">
            Dibalik Kelembutan <span className="text-gradient">Hoodie ku</span>
          </h2>
          <p className="text-zinc-600 text-lg leading-relaxed">
            Kami percaya bahwa hoodie bukan sekadar pakaian biasa, melainkan cerminan dari karakter, 
            kenyamanan rumah, dan pelindung aktivitas harian Anda.
          </p>
        </motion.div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          
          {/* Left Visual Illustration */}
          <motion.div className="lg:col-span-5 flex justify-center" variants={itemVariants}>
            <div className="w-full max-w-[380px] aspect-square bg-white border border-zinc-200/80 rounded-3xl p-8 flex items-center justify-center relative shadow-sm group">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-600/5 rounded-full blur-3xl" />
              <div className="absolute top-6 left-6 bg-amber-50 border border-amber-500/20 text-amber-600 text-xs font-bold px-3 py-1 rounded-md">
                EZZE Style
              </div>
              
              <motion.svg 
                className="w-48 h-48 z-10" 
                viewBox="0 0 100 100" 
                xmlns="http://www.w3.org/2000/svg"
                whileHover={{ rotate: 45 }}
                transition={{ type: "spring", stiffness: 150, damping: 15 }}
              >
                <circle cx="50" cy="50" r="45" fill="#141418" stroke="#2a2a35" strokeWidth="1" />
                <path d="M 30 50 L 50 30 L 70 50 L 50 70 Z" fill="none" stroke="#d97706" strokeWidth="1.5" />
                <circle cx="50" cy="30" r="3" fill="#fff" />
                <circle cx="50" cy="70" r="3" fill="#fff" />
                <circle cx="30" cy="50" r="3" fill="#fff" />
                <circle cx="70" cy="50" r="3" fill="#fff" />
                <text x="50" y="53" fontFamily="var(--font-title)" fontWeight="800" fontSize="8" fill="#fff" textAnchor="middle">
                  EZZE
                </text>
              </motion.svg>
            </div>
          </motion.div>

          {/* Right Text Content */}
          <motion.div className="lg:col-span-7 flex flex-col justify-center" variants={itemVariants}>
            <h3 className="font-extrabold text-3xl text-zinc-900 mb-6">Misi Kami: Kualitas Tanpa Kompromi</h3>
            
            <p className="text-zinc-600 leading-relaxed mb-6">
              Berdiri sejak tahun 2021, <strong className="text-zinc-900">Hoodie ku.</strong> lahir dari kegelisahan akan sulitnya 
              menemukan hoodie lokal yang memiliki standar ketebalan dan kelembutan internasional. 
              Kami mendedikasikan ribuan jam riset untuk memadukan serat katun terbaik dengan teknik 
              tenun khusus guna menciptakan produk legendaris kami dengan label <strong className="text-amber-600">EZZE</strong>.
            </p>
            
            <p className="text-zinc-600 leading-relaxed mb-8">
              Komitmen kami tidak pernah goyah dalam mengedepankan kelestarian lingkungan dan transparansi produksi. 
              Setiap helai benang katun combed bersumber dari perkebunan organik yang tersertifikasi ramah lingkungan, 
              memberikan produk yang tidak hanya luar biasa saat Anda pakai, tetapi juga ramah bagi bumi tercinta.
            </p>

            <div className="flex flex-col gap-5">
              <div className="flex gap-4 p-5 bg-white border border-zinc-200/80 rounded-2xl hover:border-zinc-300 transition-all duration-200">
                <span className="text-2xl">🛡️</span>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Garansi 1 Tahun</h4>
                  <p className="text-sm text-zinc-500">Kami menjamin warna tidak luntur dan jahitan tidak lepas selama 1 tahun pemakaian normal.</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-white border border-zinc-200/80 rounded-2xl hover:border-zinc-300 transition-all duration-200">
                <span className="text-2xl">🌱</span>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Bahan Organik</h4>
                  <p className="text-sm text-zinc-500">Serat katun 100% alami, ramah lingkungan, aman bagi kulit sensitif (Hypoallergenic).</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* EXTRA CONTENT BLOCK FOR DEEP SCROLLABILITY: Brand Timeline */}
        <motion.div className="border-t border-zinc-200 pt-20" variants={itemVariants}>
          <div className="max-w-3xl mx-auto">
            <h3 className="font-extrabold text-3xl text-zinc-900 text-center mb-12">Perjalanan Kami</h3>
            
            <div className="relative border-l-2 border-amber-600/30 pl-8 ml-4 flex flex-col gap-12">
              <div className="relative">
                <span className="absolute -left-[41px] top-1 bg-amber-600 w-4 h-4 rounded-full border-4 border-white" />
                <h4 className="font-bold text-lg text-zinc-900 mb-1">2021 — Awal Pendirian</h4>
                <p className="text-sm text-zinc-500">Lahir dengan satu mesin tenun dan tekad merajut hoodie lokal berstandar kualitas dunia.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 bg-amber-600 w-4 h-4 rounded-full border-4 border-white" />
                <h4 className="font-bold text-lg text-zinc-900 mb-1">2023 — Peluncuran Seri EZZE</h4>
                <p className="text-sm text-zinc-500">Seri EZZE resmi diperkenalkan dan langsung meraih penghargaan sebagai brand streetwear lokal pendatang baru terfavorit.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 bg-amber-600 w-4 h-4 rounded-full border-4 border-white" />
                <h4 className="font-bold text-lg text-zinc-900 mb-1">2026 — Go Green Initiative</h4>
                <p className="text-sm text-zinc-500">Meluncurkan material katun organik bersertifikasi Oeko-Tex sepenuhnya ramah lingkungan.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
