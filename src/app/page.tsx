"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import HoodieSvg from "@/components/HoodieSvg";
import TypewriterText from "@/components/TypewriterText";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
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

  const phrases = [
    "EZZE Premium Hoodie",
    "Hoodie-Ku Terkeren",
    "Streetwear Terbaik"
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-screen -mt-24 md:-mt-28 pt-24 md:pt-28 flex flex-col justify-center bg-gradient-to-br from-amber-500/5 via-transparent to-transparent pb-16 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-amber-500/5 to-transparent pointer-events-none -z-10" />
      
      {/* Hero Section Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full my-auto">
        
        {/* Left Side Content */}
        <motion.div className="lg:col-span-7 flex flex-col items-start text-left" variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-6">
            ✦ Premium Streetwear
          </div>
          
          <h1 className="font-extrabold text-5xl md:text-6xl tracking-tight text-zinc-900 leading-[1.1] mb-6">
            Your Second Skin.<br />
            <span className="text-gradient">
              <TypewriterText phrases={phrases} className="text-gradient" cursorClassName="bg-amber-600" />
            </span>
          </h1>
          
          <p className="text-lg text-zinc-600 leading-relaxed max-w-xl mb-8">
            Dibuat khusus untuk Anda yang menghargai kenyamanan mutlak dan estetika minimalis. 
            Menggunakan bahan katun pilihan terbaik dengan tanda bordir eksklusif <strong className="text-amber-600">EZZE</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
            <Link 
              href="/collections" 
              className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-amber-600/20 hover:shadow-amber-600/30 text-center transition-all duration-200"
            >
              Lihat Koleksi
            </Link>
            <Link 
              href="/hoodie-lab" 
              className="bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 font-bold px-8 py-3.5 rounded-xl text-zinc-800 text-center flex items-center justify-center gap-2 transition-all duration-200"
            >
              🧪 Coba Hoodie-Lab
            </Link>
          </div>
          
          {/* Stats Section */}
          <div className="flex gap-12 border-t border-zinc-200/80 pt-8 w-full">
            <div>
              <h3 className="font-extrabold text-3xl text-zinc-900 mb-1">100%</h3>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Cotton Fleece</p>
            </div>
            <div>
              <h3 className="font-extrabold text-3xl text-zinc-900 mb-1">330+</h3>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">GSM Heavyweight</p>
            </div>
            <div>
              <h3 className="font-extrabold text-3xl text-zinc-900 mb-1">50k+</h3>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Pelanggan Puas</p>
            </div>
          </div>
        </motion.div>
 
        {/* Right Side Visual Showcase */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center relative"
          variants={itemVariants}
        >
          <div className="w-full max-w-[440px] aspect-[11/12] bg-gradient-to-br from-white to-zinc-50 border border-zinc-200/80 rounded-3xl p-4 flex items-center justify-center relative shadow-xl shadow-zinc-200/50 group overflow-hidden">
            <motion.div 
              className="w-full h-full relative flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/hoodieku.png" 
                alt="EZZE Premium Hoodie" 
                className="max-w-full max-h-full object-contain filter drop-shadow-2xl rounded-2xl"
              />
            </motion.div>
            
            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md border border-zinc-200/80 rounded-full px-4 py-1.5 text-[10px] font-bold text-zinc-600 shadow-sm uppercase tracking-wider">
              ✦ Oeko-Tex Standard 100
            </div>
          </div>
        </motion.div>
      </div>

      {/* ADDITIONAL SCROLLABLE BANNER FOR EXTENSIVE PAGE DATA */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 mt-16">
        <div className="bg-white/65 backdrop-blur-md border border-zinc-200/50 rounded-3xl p-8 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal direction="up" delay={0}>
            <div>
              <div className="text-3xl mb-3">🏆</div>
              <h4 className="font-bold text-base text-zinc-900 mb-1">Desain Streetwear Orisinal</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">Setiap potongan dirancang di studio kami dengan proporsi sempurna untuk gaya streetwear modern yang premium.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <div>
              <div className="text-3xl mb-3">⚙️</div>
              <h4 className="font-bold text-base text-zinc-900 mb-1">QC Ketat 3 Tahap</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">Kami memastikan tidak ada jahitan renggang, noda benang, maupun penyusutan ekstrim sebelum dikirimkan ke tangan Anda.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <div>
              <div className="text-3xl mb-3">🤝</div>
              <h4 className="font-bold text-base text-zinc-900 mb-1">Pelayanan Pelanggan Utama</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">Tersedia garansi penukaran ukuran jika dirasa kurang pas serta tim admin WhatsApp yang siap sedia membantu.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* NEW SECTION 1: TIMELINE FILOSOFI PRODUKSI (CRAFTMANSHIP ROADMAP) */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-32">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
              ✦ Senjata Kenyamanan
            </span>
            <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
              Dari Ladang Katun ke <span className="text-gradient">Kulit Kedua Anda</span>
            </h2>
            <p className="text-zinc-500 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
              Menyingkap proses detail di balik pembuatan setiap Hoodie ku untuk memastikan kualitas streetwear berkelas dunia.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative border-l border-zinc-200 ml-4 md:ml-32 pl-8 md:pl-16 space-y-16">
          {/* Step 1 */}
          <ScrollReveal direction="left" delay={0}>
            <div className="relative">
              <span className="absolute -left-[41px] md:-left-[73px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-600/20">
                1
              </span>
              <div className="bg-white border border-zinc-200/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Langkah Pertama</span>
                <h3 className="font-bold text-xl text-zinc-900 mt-1 mb-3">Pemilihan Serat Katun Organik Pilihan</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Kami hanya memilih serat katun combed organik berhelai panjang (long-staple). Serat ini ditenun dengan presisi tinggi untuk menghasilkan benang yang super halus, kuat, dan tidak mudah rontok saat diproses lebih lanjut.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 2 */}
          <ScrollReveal direction="left" delay={0.1}>
            <div className="relative">
              <span className="absolute -left-[41px] md:-left-[73px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-600/20">
                2
              </span>
              <div className="bg-white border border-zinc-200/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Teknologi Rajutan</span>
                <h3 className="font-bold text-xl text-zinc-900 mt-1 mb-3">Penenunan Heavyweight 330 GSM</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Ditenun menggunakan mesin pemintal khusus bertekanan tinggi untuk mencapai densitas heavyweight 330 GSM. Ini menghasilkan hoodie yang memiliki ketebalan visual kokoh (boxy structure), memberikan perlindungan termal sekaligus sirkulasi udara mikro yang sejuk.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 3 */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="relative">
              <span className="absolute -left-[41px] md:-left-[73px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-600/20">
                3
              </span>
              <div className="bg-white border border-zinc-200/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Proses Finishing</span>
                <h3 className="font-bold text-xl text-zinc-900 mt-1 mb-3">Double Napping Fleece Lembut</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Bagian dalam kain melalui proses pencukuran bulu mikro (napping) sebanyak dua kali. Menghasilkan tekstur fleece bagaikan beludru yang sangat lembut di kulit, ramah bagi kulit sensitif, dan berdaya serap keringat tinggi.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 4 */}
          <ScrollReveal direction="left" delay={0.3}>
            <div className="relative">
              <span className="absolute -left-[41px] md:-left-[73px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-600/20">
                4
              </span>
              <div className="bg-white border border-zinc-200/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Pemberian Tanda Bordir</span>
                <h3 className="font-bold text-xl text-zinc-900 mt-1 mb-3">Bordir Tiga Dimensi Tulisan EZZE</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Setiap helai pakaian disematkan bordir eksklusif <strong className="text-amber-600">EZZE</strong> menggunakan jarum benang logam premium bermesin komputer HD. Hasil bordiran terlihat sangat tebal, rapi, berkilau elegan, dan tidak akan terurai seumur hidup.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* NEW SECTION 2: LOOKBOOK MODERN STREETWEAR (IMAGE GRID COLLAGE) */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-36">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
              ✦ Inspirasi Streetwear
            </span>
            <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
              Style Lookbook <span className="text-gradient">EZZE Inspirations</span>
            </h2>
            <p className="text-zinc-500 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
              Padu padan hoodie minimalis orisinal kami dengan gaya jalanan modern yang bersih, rapi, dan mencuri perhatian.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <ScrollReveal direction="up" delay={0}>
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 group h-full">
              <div className="aspect-[4/3] rounded-2xl bg-zinc-100 flex items-center justify-center p-6 mb-6 relative overflow-hidden">
                <HoodieSvg color="#1b1b1f" customText="EZZE" textColor="#d97706" badgeText="PREMIUM" />
                <div className="absolute top-4 left-4 bg-amber-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Obsidian Style
                </div>
              </div>
              <h4 className="font-extrabold text-lg text-zinc-900 group-hover:text-amber-600 transition-colors duration-200">Obsidian Stealth Black Look</h4>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Dipadukan dengan cargo pants abu-abu gelap, sepatu sneaker putih bersih, dan aksesoris rantai perak di pinggang untuk gaya streetwear elegan.
              </p>
            </div>
          </ScrollReveal>

          {/* Card 2 */}
          <ScrollReveal direction="up" delay={0.1}>
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 group h-full">
              <div className="aspect-[4/3] rounded-2xl bg-zinc-100 flex items-center justify-center p-6 mb-6 relative overflow-hidden">
                <HoodieSvg color="#eae6df" customText="EZZE" textColor="#1b1b1f" badgeText="LUXURY" />
                <div className="absolute top-4 left-4 bg-amber-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Minimalist
                </div>
              </div>
              <h4 className="font-extrabold text-lg text-zinc-900 group-hover:text-amber-600 transition-colors duration-200">Off-White Minimalist Concept</h4>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Kombinasi off-white clean dengan celana katun linen warna beige hangat dan kacamata hitam untuk penampilan kasual santai namun berkelas tinggi.
              </p>
            </div>
          </ScrollReveal>

          {/* Card 3 */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 group h-full">
              <div className="aspect-[4/3] rounded-2xl bg-zinc-100 flex items-center justify-center p-6 mb-6 relative overflow-hidden">
                <HoodieSvg color="#4d5d53" customText="EZZE" textColor="#ffffff" badgeText="STREETWEAR" />
                <div className="absolute top-4 left-4 bg-amber-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Aesthetic Sage
                </div>
              </div>
              <h4 className="font-extrabold text-lg text-zinc-900 group-hover:text-amber-600 transition-colors duration-200">Sage Green Boxy Oversized Look</h4>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Sangat memikat dipadukan dengan ripped denim warna biru pudar (light wash jeans) dan topi baseball canvas untuk estetika perkotaan yang estetik.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* NEW SECTION 3: BANNER CTA INTERACTIVE HOODIE LAB */}
      <ScrollReveal direction="up">
        <section className="max-w-7xl mx-auto px-6 md:px-8 mt-36 mb-12">
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 rounded-3xl p-8 md:p-16 border border-zinc-800 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-8 text-left">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold text-xs uppercase tracking-wider mb-6">
                  🧪 Simulasi Lab Interaktif
                </span>
                <h3 className="font-extrabold text-3xl md:text-4xl text-white tracking-tight leading-tight mb-4">
                  Punya Ide Desain Hoodie Sendiri?<br />
                  Realisasikan di <span className="text-amber-500">Hoodie-Lab!</span>
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-xl mb-8">
                  Teknologi simulator lab kami memungkinkan Anda memilih warna hoodie terpopuler dan memvisualisasikan bordir dada kustom buatan Anda secara instan. Cocok untuk pesanan individu premium maupun seragam komunitas keren!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/hoodie-lab"
                    className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-sm font-bold px-8 py-3.5 rounded-xl text-center transition-all duration-200"
                  >
                    Buka Hoodie-Lab
                  </Link>
                  <Link
                    href="/collections"
                    className="bg-transparent border border-zinc-700 hover:border-zinc-500 active:scale-95 text-zinc-300 text-sm font-bold px-8 py-3.5 rounded-xl text-center transition-all duration-200"
                  >
                    Jelajahi Produk
                  </Link>
                </div>
              </div>
              
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-[200px] h-[240px] bg-zinc-800/40 border border-zinc-700/50 rounded-2xl p-6 flex items-center justify-center shadow-lg">
                  <HoodieSvg color="#6b1d24" customText="EZZE" textColor="#ffffff" badgeText="CUSTOM LAB" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </motion.div>
  );
}
