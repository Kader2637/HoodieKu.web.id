"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HoodieSvg from "@/components/HoodieSvg";

interface Product {
  id: number;
  title: string;
  price: string;
  rating: string;
  category: "classic" | "oversized" | "zipper";
  badge?: string;
  color: string;
  textColor: string;
  badgeText: string;
  desc: string;
  bgClass: string;
}

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 1,
      title: "EZZE Classic Signature Black",
      price: "Rp 349.000",
      rating: "4.9 (1.2k)",
      category: "classic",
      badge: "Best Seller",
      color: "#1b1b1f",
      textColor: "#f59e0b",
      badgeText: "PREMIUM",
      bgClass: "from-zinc-900 to-zinc-950",
      desc: "Koleksi ikonik orisinal kami. Menampilkan warna hitam obsidian pekat yang melambangkan keanggunan abadi dengan sulaman teks EZZE warna emas metalik di dada.",
    },
    {
      id: 2,
      title: "EZZE Oversized Sage Green",
      price: "Rp 379.000",
      rating: "4.8 (850)",
      category: "oversized",
      badge: "New Release",
      color: "#4d5d53",
      textColor: "#ffffff",
      badgeText: "STREETWEAR",
      bgClass: "from-emerald-900/10 to-emerald-950/15",
      desc: "Potongan boxy oversized modern yang santai. Menampilkan warna hijau sage estetik yang menenangkan, berpadu sempurna dengan kaos dalam warna kontras.",
    },
    {
      id: 3,
      title: "EZZE Sporty Crimson Zipper",
      price: "Rp 369.000",
      rating: "4.7 (620)",
      category: "zipper",
      badge: "Popular",
      color: "#6b1d24",
      textColor: "#ffffff",
      badgeText: "SPORT",
      bgClass: "from-red-900/10 to-red-950/15",
      desc: "Praktis dan dinamis dengan ritsleting logam berkualitas tinggi. Warna merah crimson yang berani memberikan energi instan pada gaya harian Anda.",
    },
    {
      id: 4,
      title: "EZZE Minimalist Off-White",
      price: "Rp 399.000",
      rating: "5.0 (480)",
      category: "classic",
      badge: "Edisi Terbatas",
      color: "#eae6df",
      textColor: "#1b1b1f",
      badgeText: "LUXURY",
      bgClass: "from-amber-100/20 to-amber-200/20",
      desc: "Dirancang untuk kaum minimalis yang menyukai kebersihan. Warna putih gading (off-white) premium dengan rincian tali berwarna kontras yang memikat.",
    },
    {
      id: 5,
      title: "EZZE Royal Navy Zipper",
      price: "Rp 369.000",
      rating: "4.8 (340)",
      category: "zipper",
      badge: "Staff Pick",
      color: "#1e3a8a",
      textColor: "#ffffff",
      badgeText: "ROYAL",
      bgClass: "from-blue-900/10 to-blue-950/15",
      desc: "Warna biru navy klasik yang memberikan kesan cerdas dan sporty. Dilengkapi ritsleting perak logam yang kokoh dan saku kanguru ganda yang praktis.",
    },
    {
      id: 6,
      title: "EZZE Heavy Heather Grey",
      price: "Rp 349.000",
      rating: "4.9 (980)",
      category: "classic",
      color: "#9ca3af",
      textColor: "#1b1b1f",
      badgeText: "ATHLETIC",
      bgClass: "from-zinc-200/30 to-zinc-300/30",
      desc: "Warna abu-abu misty melange klasik yang santai namun atletis. Sangat cocok dipadukan dengan celana olahraga (sweatpants) untuk setelan homewear maksimal.",
    },
    {
      id: 7,
      title: "EZZE Dusty Pink Oversized",
      price: "Rp 379.000",
      rating: "4.8 (290)",
      category: "oversized",
      badge: "Trending",
      color: "#f472b6",
      textColor: "#ffffff",
      badgeText: "PASTEL",
      bgClass: "from-pink-900/10 to-pink-950/15",
      desc: "Gaya streetwear pastel lembut yang modern. Warna dusty pink yang redup memberikan getaran kasual yang modis untuk wanita maupun pria (unisex).",
    },
    {
      id: 8,
      title: "EZZE Warm Sand Classic",
      price: "Rp 349.000",
      rating: "4.7 (410)",
      category: "classic",
      color: "#d97706",
      textColor: "#ffffff",
      badgeText: "SANDY",
      bgClass: "from-amber-500/10 to-amber-600/15",
      desc: "Warna coklat pasir hangat yang estetik. Menggunakan rajutan katun combed 100% dengan kelembutan ekstra tinggi di bagian rib pinggang dan lengan.",
    },
    {
      id: 9,
      title: "EZZE Deep Forest Green",
      price: "Rp 359.000",
      rating: "4.9 (310)",
      category: "classic",
      badge: "Terlaris",
      color: "#14532d",
      textColor: "#ffffff",
      badgeText: "NATURE",
      bgClass: "from-green-900/10 to-green-950/15",
      desc: "Hijau hutan tua yang memancarkan aura dewasa dan berkelas. Sangat tebal namun sejuk berkat rajutan katun combed 330 GSM yang bernapas.",
    },
    {
      id: 10,
      title: "EZZE Rich Mocha Oversized",
      price: "Rp 389.000",
      rating: "4.9 (180)",
      category: "oversized",
      badge: "Edisi Khusus",
      color: "#78350f",
      textColor: "#f59e0b",
      badgeText: "EARTH",
      bgClass: "from-orange-950/10 to-orange-950/20",
      desc: "Koleksi Earth-Tone premium kami. Warna coklat moka tua yang kaya memberikan kesan hangat dan nyaman, terbuat dari 100% fleece katun organik pilihan.",
    },
    {
      id: 11,
      title: "EZZE Street Mustard Zipper",
      price: "Rp 369.000",
      rating: "4.6 (120)",
      category: "zipper",
      color: "#eab308",
      textColor: "#1b1b1f",
      badgeText: "BOLD",
      bgClass: "from-yellow-500/10 to-yellow-600/15",
      desc: "Warna kuning mustard retro yang energik untuk Anda yang suka menjadi pusat perhatian. Dilengkapi ritsleting logam YKK antik dan tali kerudung premium.",
    },
    {
      id: 12,
      title: "EZZE Lavender Soft Pastel",
      price: "Rp 379.000",
      rating: "4.8 (210)",
      category: "oversized",
      color: "#c084fc",
      textColor: "#ffffff",
      badgeText: "PASTEL",
      bgClass: "from-purple-900/10 to-purple-950/15",
      desc: "Warna ungu lavender pastel lembut yang modis. Memberikan tampilan segar, bersih, dan estetik untuk melengkapi outfit streetwear harian Anda.",
    },
  ];

  const filteredProducts = activeFilter === "all" 
    ? products 
    : products.filter(p => p.category === activeFilter);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  const handleBuyWhatsApp = (product: Product) => {
    const text = encodeURIComponent(
      `Halo Hoodie ku, saya ingin memesan "${product.title}" seharga ${product.price}. Tolong infokan prosedur pemesanannya ya.`
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, "_blank");
  };

  // Variants for staggered children anim
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 }
    },
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 md:px-8 py-8"
    >
      {/* Header & Filter Row */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-12 border-b border-zinc-200 pb-8">
        <div>
          <span className="inline-block text-xs uppercase tracking-widest text-amber-600 font-bold mb-2">
            ✦ Koleksi Terkini (12 Produk)
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
            Temukan <span className="text-gradient">Style EZZE</span> Anda
          </h2>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-2 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200/50 self-start lg:self-auto">
          {["all", "classic", "oversized", "zipper"].map((filter) => (
            <button
              key={filter}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 relative ${
                activeFilter === filter 
                  ? "text-zinc-900" 
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              <span className="relative z-10">
                {filter === "all" ? "Semua" : filter}
              </span>
              {activeFilter === filter && (
                <motion.span 
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-white shadow-sm border border-zinc-200/50 rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Grid items */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeFilter} // Re-animate grid whenever active filter changes
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div 
              layout
              key={product.id}
              variants={itemVariants}
              className="bg-white border border-zinc-200/60 rounded-3xl p-5 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-amber-600 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full z-10 shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  {/* Visual SVG Container */}
                  <div className={`aspect-[10/11] rounded-2xl bg-gradient-to-b ${product.bgClass} flex items-center justify-center p-6 mb-5 overflow-hidden relative`}>
                    <motion.div 
                      className="w-full h-full flex items-center justify-center"
                      whileHover={{ scale: 1.06, y: -4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <HoodieSvg 
                        color={product.color} 
                        textColor={product.textColor} 
                        customText="EZZE" 
                        badgeText={product.badgeText}
                      />
                    </motion.div>
                  </div>
                </div>

                <h4 className="font-extrabold text-base text-zinc-900 leading-tight mb-2 group-hover:text-amber-600 transition-colors duration-200">
                  {product.title}
                </h4>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-extrabold text-amber-600 text-lg">{product.price}</span>
                  <span className="text-xs text-zinc-500 font-semibold flex items-center gap-1">
                    ⭐ {product.rating}
                  </span>
                </div>
                <button 
                  className="w-full bg-white hover:bg-zinc-50 border border-zinc-200 active:scale-95 text-zinc-700 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-200"
                  onClick={() => openModal(product)}
                >
                  Lihat Detail
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* DETAIL MODAL WITH ANIMATE PRESENCE */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop opacity fade */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
            />
            
            {/* Modal Card content zoom-in */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white border border-zinc-200/80 rounded-3xl p-6 md:p-8 max-w-3xl w-full relative z-10 shadow-2xl overflow-hidden"
            >
              <button 
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-all duration-200 font-bold"
                onClick={closeModal}
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-4">
                {/* Left product visual */}
                <div className={`col-span-12 md:col-span-5 aspect-[10/12] rounded-2xl bg-gradient-to-br ${selectedProduct.bgClass} flex items-center justify-center p-8`}>
                  <div className="w-full h-full flex items-center justify-center">
                    <HoodieSvg 
                      color={selectedProduct.color} 
                      textColor={selectedProduct.textColor} 
                      customText="EZZE" 
                      badgeText={selectedProduct.badgeText}
                    />
                  </div>
                </div>

                {/* Right detailed specs */}
                <div className="col-span-12 md:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-extrabold text-2xl text-zinc-900 leading-tight mb-2">
                      {selectedProduct.title}
                    </h3>
                    <div className="text-2xl font-extrabold text-amber-600 mb-4">
                      {selectedProduct.price}
                    </div>
                    <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                      {selectedProduct.desc}
                    </p>

                    <h5 className="font-bold text-xs uppercase tracking-wider text-zinc-400 mb-3">Spesifikasi Premium</h5>
                    <ul className="space-y-2 mb-6">
                      <li className="text-xs text-zinc-600 flex items-center gap-2 font-medium">
                        <span className="text-amber-600 font-bold">✦</span> Heavyweight 100% Cotton Combed Fleece 330 GSM
                      </li>
                      <li className="text-xs text-zinc-600 flex items-center gap-2 font-medium">
                        <span className="text-amber-600 font-bold">✦</span> Jahitan ganda super kuat anti-sobek (Overdeck 3-Jarum)
                      </li>
                      <li className="text-xs text-zinc-600 flex items-center gap-2 font-medium">
                        <span className="text-amber-600 font-bold">✦</span> Sablon/Bordir HD presisi tinggi logo EZZE
                      </li>
                      <li className="text-xs text-zinc-600 flex items-center gap-2 font-medium">
                        <span className="text-amber-600 font-bold">✦</span> Garansi warna & ketahanan jahitan selama 1 tahun
                      </li>
                    </ul>
                  </div>

                  <button 
                    className="w-full bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-widest shadow-lg shadow-amber-600/20 transition-all duration-200 text-center" 
                    onClick={() => handleBuyWhatsApp(selectedProduct)}
                  >
                    Beli via WhatsApp Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
