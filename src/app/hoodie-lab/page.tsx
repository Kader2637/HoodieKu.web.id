"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import HoodieSvg from "@/components/HoodieSvg";

interface ColorOption {
  hex: string;
  name: string;
}

export default function HoodieLab() {
  const [hoodieColor, setHoodieColor] = useState<string>("#1b1b1f");
  const [customText, setCustomText] = useState<string>("EZZE");
  const [textColor, setTextColor] = useState<string>("#f59e0b");
  const [quantity, setQuantity] = useState<number>(12);
  const [pricePerPcs, setPricePerPcs] = useState<number>(195000);
  const [totalPrice, setTotalPrice] = useState<number>(2340000);

  const colors: ColorOption[] = [
    { name: "Obsidian Black", hex: "#1b1b1f" },
    { name: "Sage Green", hex: "#4d5d53" },
    { name: "Crimson Red", hex: "#6b1d24" },
    { name: "Off-White", hex: "#eae6df" },
    { name: "Navy Royal", hex: "#1e3a8a" },
    { name: "Heather Grey", hex: "#9ca3af" },
    { name: "Dusty Pink", hex: "#f472b6" },
    { name: "Forest Green", hex: "#14532d" },
  ];

  const fontColors = [
    { name: "Gold Amber", hex: "#f59e0b" },
    { name: "Pure White", hex: "#ffffff" },
    { name: "Obsidian Black", hex: "#1b1b1f" },
    { name: "Emerald Green", hex: "#10b981" },
    { name: "Street Pink", hex: "#ec4899" },
    { name: "Royal Blue", hex: "#3b82f6" },
  ];

  useEffect(() => {
    let basePrice = 210000;
    if (quantity >= 100) basePrice = 165000;
    else if (quantity >= 50) basePrice = 175000;
    else if (quantity >= 24) basePrice = 185000;
    else if (quantity >= 12) basePrice = 195000;
    else basePrice = 220000;

    setPricePerPcs(basePrice);
    setTotalPrice(basePrice * quantity);
  }, [quantity]);

  const handleTextChange = (val: string) => {
    const upperText = val.toUpperCase().replace(/[^A-Z0-9 ]/g, "").substring(0, 10);
    setCustomText(upperText);
  };

  const sendCustomOrder = () => {
    if (quantity < 12) {
      alert("Pemesanan kustom minimal adalah 12 pcs.");
      return;
    }
    const colorObj = colors.find(c => c.hex === hoodieColor);
    const fontObj = fontColors.find(f => f.hex === textColor);

    const text = encodeURIComponent(
      `Halo Hoodie ku Lab! Saya ingin memesan hoodie kustom hasil simulator website:\n\n` +
      `- Warna Hoodie: ${colorObj?.name || hoodieColor}\n` +
      `- Teks Dada: "${customText}"\n` +
      `- Warna Teks: ${fontObj?.name || textColor}\n` +
      `- Jumlah Pesanan: ${quantity} pcs\n` +
      `- Estimasi Harga: Rp ${pricePerPcs.toLocaleString("id-ID")}/pcs\n` +
      `- Total Biaya: Rp ${totalPrice.toLocaleString("id-ID")}\n\n` +
      `Tolong bantu konfirmasi order dan desain ini ya!`
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, "_blank");
  };

  const pricingTiers = [
    { min: "1–11 pcs", price: "Rp 220.000/pcs", note: "Small Batch" },
    { min: "12–23 pcs", price: "Rp 195.000/pcs", note: "Minimum Order" },
    { min: "24–49 pcs", price: "Rp 185.000/pcs", note: "Diskon 5%" },
    { min: "50–99 pcs", price: "Rp 175.000/pcs", note: "Grosir" },
    { min: "100+ pcs", price: "Rp 165.000/pcs", note: "Best Deal" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 md:px-8 py-8"
    >
      {/* Header */}
      <ScrollReveal direction="up">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            🧪 Interactive Lab
          </span>
          <h1 className="font-extrabold text-5xl text-zinc-900 tracking-tight mb-4">
            Kustomisasikan{" "}
            <span className="text-gradient">Hoodie EZZE</span> Anda
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-base leading-relaxed">
            Buat hoodie eksklusif versi Anda sendiri! Ubah warna dasar dan ketik teks cetak/bordir
            impian Anda untuk dicetak langsung pada hoodie premium kami.
          </p>
        </div>
      </ScrollReveal>

      {/* Lab Grid: Preview + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-32">
        {/* LEFT: Live Preview Card */}
        <ScrollReveal direction="left" className="lg:col-span-5">
          <div className="bg-white border border-zinc-200/60 rounded-3xl overflow-hidden shadow-sm sticky top-32">
            <div className="aspect-square bg-gradient-to-br from-zinc-100 to-zinc-50 flex items-center justify-center p-10 relative">
              <motion.div
                key={hoodieColor + textColor}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="w-full h-full flex items-center justify-center"
              >
                <HoodieSvg
                  color={hoodieColor}
                  customText={customText || "EZZE"}
                  textColor={textColor}
                  badgeText="CUSTOM"
                  style={{ width: "90%", height: "90%" }}
                />
              </motion.div>
            </div>
            <div className="px-6 py-4 bg-white border-t border-zinc-100 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                <span className="pulse-dot" /> Live Preview
              </span>
              <span className="text-xs text-zinc-400 font-mono">
                {hoodieColor.toUpperCase()} / {customText || "—"}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* RIGHT: Controls Panel */}
        <ScrollReveal direction="right" className="lg:col-span-7">
          <div className="card-glow p-8">
            <h3 className="font-extrabold text-2xl text-zinc-900 mb-2">Panel Kontrol Desain</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Konfigurasikan hoodie impian Anda di bawah ini. Perubahan ditampilkan secara real-time pada panel preview.
            </p>

            {/* 1. Hoodie Color */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                1. Pilih Warna Hoodie
              </label>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <motion.button
                    key={c.hex}
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.15 }}
                    onClick={() => setHoodieColor(c.hex)}
                    title={c.name}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 shadow-sm ${
                      hoodieColor === c.hex
                        ? "border-amber-500 ring-2 ring-amber-500/30 scale-110"
                        : "border-zinc-200 hover:border-zinc-400"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <p className="text-xs text-zinc-400 mt-2">
                Warna aktif: <strong className="text-zinc-600">{colors.find(c => c.hex === hoodieColor)?.name}</strong>
              </p>
            </div>

            {/* 2. Custom Text */}
            <div className="mb-8">
              <label htmlFor="textInput" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                2. Ubah Teks Utama (Bordir/Sablon)
              </label>
              <input
                type="text"
                id="textInput"
                maxLength={10}
                value={customText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Contoh: EZZE"
                className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-bold text-lg tracking-widest focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-300"
              />
              <p className="text-xs text-zinc-400 mt-1.5">Maksimal 10 karakter huruf kapital & angka.</p>
            </div>

            {/* 3. Font Color */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                3. Pilih Warna Font Teks
              </label>
              <div className="flex flex-wrap gap-3">
                {fontColors.map((f) => (
                  <motion.button
                    key={f.hex}
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.15 }}
                    onClick={() => setTextColor(f.hex)}
                    title={f.name}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 shadow-sm ${
                      textColor === f.hex
                        ? "border-amber-500 ring-2 ring-amber-500/30 scale-110"
                        : "border-zinc-200 hover:border-zinc-400"
                    }`}
                    style={{ backgroundColor: f.hex }}
                  />
                ))}
              </div>
            </div>

            {/* 4. Quantity */}
            <div className="mb-8">
              <label htmlFor="orderQty" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                4. Estimasi Jumlah Pemesanan
              </label>
              <input
                type="number"
                id="orderQty"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-bold text-lg focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200"
              />
              <p className="text-xs text-zinc-400 mt-1.5">Pemesanan minimal custom teks sendiri: 12 pcs.</p>
            </div>

            {/* Price Estimate Box */}
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-6 mb-6 text-white">
              <div className="flex justify-between items-center mb-3">
                <span className="text-zinc-400 text-sm">Harga per pcs:</span>
                <span className="font-bold text-lg">Rp {pricePerPcs.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between items-center border-t border-zinc-700 pt-3">
                <span className="text-zinc-400 text-sm">Total Biaya Produksi:</span>
                <motion.span
                  key={totalPrice}
                  initial={{ scale: 0.9, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-extrabold text-2xl text-amber-500"
                >
                  Rp {totalPrice.toLocaleString("id-ID")}
                </motion.span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={sendCustomOrder}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-widest shadow-lg shadow-amber-600/20 transition-colors duration-200"
            >
              Hubungi WhatsApp untuk Produksi
            </motion.button>
          </div>
        </ScrollReveal>
      </div>

      {/* Pricing Tiers Section */}
      <ScrollReveal direction="up">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            ✦ Tabel Harga Grosir
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
            Semakin Banyak, Semakin <span className="text-gradient">Hemat!</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
        {pricingTiers.map((tier, i) => (
          <ScrollReveal key={tier.min} delay={i * 0.08} direction="up">
            <div className={`rounded-3xl p-6 text-center border h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
              tier.note === "Best Deal"
                ? "bg-gradient-to-br from-amber-50 to-amber-100/50 border-amber-300 shadow-md"
                : "bg-white border-zinc-200/60"
            }`}>
              {tier.note === "Best Deal" && (
                <span className="inline-block bg-amber-600 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3">
                  Best Deal
                </span>
              )}
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mb-2">{tier.min}</p>
              <p className="font-extrabold text-xl text-zinc-900 mb-1">{tier.price}</p>
              <p className="text-xs text-zinc-400">{tier.note}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </motion.div>
  );
}
