"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

export default function SizeGuide() {
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [result, setResult] = useState<{ size: string; advice: string } | null>(null);

  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (isNaN(h) || isNaN(w)) return;

    let size = "M";
    let advice = "Rekomendasi ini berdasarkan model cutting Regular-Fit Hoodie ku.";

    if (h < 160) {
      if (w < 50) size = "S";
      else if (w < 65) size = "M";
      else size = "L";
    } else if (h < 172) {
      if (w < 55) size = "S";
      else if (w < 70) size = "M";
      else if (w < 85) size = "L";
      else size = "XL";
    } else if (h < 183) {
      if (w < 65) size = "M";
      else if (w < 80) size = "L";
      else if (w < 95) size = "XL";
      else size = "XXL";
    } else {
      if (w < 75) size = "L";
      else if (w < 90) size = "XL";
      else size = "XXL";
    }

    if (size === "XXL" || size === "XL") {
      advice = "Disarankan mengambil ukuran ini untuk efek oversized streetwear yang nyaman.";
    } else if (size === "S") {
      advice = "Cocok untuk Anda yang menyukai tampilan slim-fit fit badan.";
    }

    setResult({ size, advice });
  };

  const sizeData = [
    { size: "S", chest: 52, length: 65, sleeve: 58, shoulder: 46, weight: "45–55 kg", height: "155–165 cm" },
    { size: "M", chest: 55, length: 68, sleeve: 60, shoulder: 49, weight: "55–70 kg", height: "165–172 cm" },
    { size: "L", chest: 58, length: 71, sleeve: 62, shoulder: 52, weight: "65–80 kg", height: "170–180 cm" },
    { size: "XL", chest: 61, length: 74, sleeve: 64, shoulder: 55, weight: "75–90 kg", height: "175–185 cm" },
    { size: "XXL", chest: 64, length: 77, sleeve: 66, shoulder: 58, weight: "85–100+ kg", height: "180–195 cm" },
  ];

  const tips = [
    { icon: "📏", title: "Ukur dengan Tepat", desc: "Gunakan pita ukur fleksibel (meteran badan), bukan penggaris kaku, saat mengukur lingkar dada Anda." },
    { icon: "👕", title: "Pakai Kaos Tipis", desc: "Saat mengukur, kenakan kaos tipis agar hasil pengukuran seakurat mungkin tanpa penambahan volume berlebih." },
    { icon: "🤔", title: "Ragu? Size Up!", desc: "Jika Anda berada di antara dua ukuran, kami sarankan mengambil ukuran yang lebih besar untuk kenyamanan optimal." },
    { icon: "🔄", title: "Garansi Tukar Ukuran", desc: "Salah ukuran? Jangan khawatir. Kami menyediakan garansi tukar ukuran gratis 1x dalam 7 hari setelah penerimaan barang." },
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
            ✦ Anti Salah Ukuran
          </span>
          <h1 className="font-extrabold text-5xl text-zinc-900 tracking-tight mb-4">
            Panduan Ukuran &{" "}
            <span className="text-gradient">Kalkulator Pintar</span>
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-base leading-relaxed">
            Khawatir salah memilih ukuran? Gunakan kalkulator pintar kami atau lihat tabel ukuran standar di bawah ini.
            Kami juga menyediakan garansi tukar ukuran gratis untuk pembelian pertama Anda!
          </p>
        </div>
      </ScrollReveal>

      {/* Calculator + Table Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-32">
        {/* Calculator Card */}
        <ScrollReveal direction="left" className="lg:col-span-5">
          <div className="card-glow p-8 sticky top-32">
            <span className="inline-block text-xs uppercase tracking-widest text-amber-600 font-bold mb-2">
              🔢 Kalkulator
            </span>
            <h3 className="font-extrabold text-2xl text-zinc-900 mb-2">
              Kunci Ukuran Pintar
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Masukkan tinggi badan dan berat badan Anda untuk mendapatkan rekomendasi ukuran hoodie terbaik.
            </p>

            <form onSubmit={calculateSize} className="space-y-5">
              <div>
                <label htmlFor="height" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Tinggi Badan (cm)
                </label>
                <input
                  type="number"
                  id="height"
                  required
                  min="100"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Contoh: 170"
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-400"
                />
              </div>
              <div>
                <label htmlFor="weight" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Berat Badan (kg)
                </label>
                <input
                  type="number"
                  id="weight"
                  required
                  min="30"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Contoh: 65"
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-400"
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.96 }}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-widest shadow-lg shadow-amber-600/20 transition-colors duration-200"
              >
                Dapatkan Rekomendasi
              </motion.button>
            </form>

            {/* Result with animation */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="mt-6 bg-gradient-to-br from-amber-50 to-amber-100/50 border border-amber-200 rounded-2xl p-6 text-center"
                >
                  <p className="text-xs text-amber-700 font-bold uppercase tracking-widest mb-2">
                    Rekomendasi Ukuran Anda
                  </p>
                  <motion.span
                    className="block text-6xl font-black text-amber-600 mb-2"
                    initial={{ scale: 0.7 }}
                    animate={{ scale: [0.7, 1.1, 1] }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    {result.size}
                  </motion.span>
                  <p className="text-zinc-600 text-xs leading-relaxed">{result.advice}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>

        {/* Size Table */}
        <ScrollReveal direction="right" className="lg:col-span-7">
          <div className="bg-white border border-zinc-200/60 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 md:p-8 border-b border-zinc-100">
              <h3 className="font-extrabold text-2xl text-zinc-900 mb-1">Tabel Dimensi Ukuran (cm)</h3>
              <p className="text-zinc-500 text-xs">Toleransi perbedaan ukuran ± 1–2 cm karena proses produksi massal.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-zinc-50">
                    <th className="text-left px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Ukuran</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Lebar Dada</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Panjang</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Lengan</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Bahu</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500 hidden md:table-cell">BB Range</th>
                    <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500 hidden md:table-cell">TB Range</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeData.map((row, i) => (
                    <motion.tr
                      key={row.size}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className={`border-t border-zinc-100 hover:bg-amber-50/40 transition-colors duration-200 ${
                        result?.size === row.size ? "bg-amber-50 border-amber-200" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className={`font-extrabold text-base ${result?.size === row.size ? "text-amber-600" : "text-zinc-900"}`}>
                          {row.size}
                        </span>
                      </td>
                      <td className="text-center px-4 py-4 text-zinc-700 font-semibold">{row.chest}</td>
                      <td className="text-center px-4 py-4 text-zinc-700 font-semibold">{row.length}</td>
                      <td className="text-center px-4 py-4 text-zinc-700 font-semibold">{row.sleeve}</td>
                      <td className="text-center px-4 py-4 text-zinc-700 font-semibold">{row.shoulder}</td>
                      <td className="text-center px-4 py-4 text-zinc-500 text-xs hidden md:table-cell">{row.weight}</td>
                      <td className="text-center px-4 py-4 text-zinc-500 text-xs hidden md:table-cell">{row.height}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Tips Section */}
      <ScrollReveal direction="up">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            ✦ Tips Mengukur
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
            Cara Memilih Ukuran <span className="text-gradient">yang Tepat</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {tips.map((tip, i) => (
          <ScrollReveal key={tip.title} delay={i * 0.08} direction="up">
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group h-full">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="font-extrabold text-base text-zinc-900 mb-2 group-hover:text-amber-600 transition-colors">{tip.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{tip.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </motion.div>
  );
}
