"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

type TabKey = "outer" | "inner" | "zipper-part";

const tabsContent: Record<TabKey, { title: string; desc: string; icon: string; color: string }> = {
  outer: {
    title: "Lapisan Luar: Tahan Gesekan & Anti-Pilling",
    icon: "🧵",
    color: "#d97706",
    desc: "Lapisan luar ditenun sangat rapat menggunakan 100% benang katun combed premium. Memberikan permukaan halus yang sempurna untuk sablon berkualitas tinggi, tahan lama, dan tidak mudah berbulu (anti-pilling) meskipun telah dicuci puluhan kali.",
  },
  inner: {
    title: "Lapisan Dalam: Fleece Katun Berbulu Halus",
    icon: "☁️",
    color: "#059669",
    desc: "Lapisan dalam melalui proses pencukuran serat khusus (napping) untuk menghasilkan bulu fleece katun organik yang sangat lembut seperti beludru. Menyerap keringat dengan baik, menjaga suhu tubuh tetap nyaman, dan sangat aman untuk kulit sensitif.",
  },
  "zipper-part": {
    title: "Jahitan & Rincian Komponen Pendukung",
    icon: "⚙️",
    color: "#7c3aed",
    desc: "Setiap bagian hoodie dijahit menggunakan benang premium berkekuatan tarik tinggi dengan metode overdeck 3-jarum. Dilengkapi ritsleting YKK/custom anti-selip pada varian zipper, dan rib elastis ekstra kuat di pergelangan tangan agar tidak mudah melar.",
  },
};

const materialCards = [
  {
    icon: "📜",
    title: "Heavyweight Cotton Fleece",
    desc: "Kami menggunakan katun fleece dengan berat jenis 330 GSM, menghasilkan hoodie yang tebal, kokoh secara visual (tidak lepek), namun tetap lembut luar biasa di kulit bagian dalam.",
    accent: "330 GSM",
  },
  {
    icon: "💨",
    title: "Smart Breathability",
    desc: "Meskipun tebal, tenunan khusus kami memungkinkan sirkulasi udara mikro. Memberikan rasa hangat saat dingin, dan tidak membuat gerah saat dipakai di siang hari tropis.",
    accent: "Micro Air Flow",
  },
  {
    icon: "✂️",
    title: "Double-Stitched Seams",
    desc: "Setiap bagian hoodie dijahit menggunakan benang premium berkekuatan tinggi serta jahitan ganda (double-stitched) agar tidak mudah robek saat melakukan aktivitas ekstrem.",
    accent: "3-Needle Overdeck",
  },
  {
    icon: "🔬",
    title: "Anti-Pilling Technology",
    desc: "Permukaan luar dilapisi teknologi anti-pilling sehingga serat kain tidak membentuk gumpalan berbulu meski dicuci berulang kali, mempertahankan tampilan baru lebih lama.",
    accent: "Permanent Finish",
  },
  {
    icon: "🌿",
    title: "Eco-Friendly Dyeing",
    desc: "Proses pewarnaan menggunakan zat pewarna azo-free ramah lingkungan yang telah tersertifikasi Oeko-Tex Standard 100. Aman bagi bayi, kulit sensitif, dan bumi kita.",
    accent: "Oeko-Tex Certified",
  },
  {
    icon: "🧪",
    title: "Wash Resistance Testing",
    desc: "Setiap lot produksi menjalani uji ketahanan warna melalui 50 siklus pencucian mesin sebelum lolos QC. Warna tetap solid, segar, dan tidak pudar secara signifikan.",
    accent: "50x Wash Test",
  },
];

export default function Material() {
  const [activeTab, setActiveTab] = useState<TabKey>("outer");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 md:px-8 py-8"
    >
      {/* PAGE HEADER */}
      <ScrollReveal direction="up">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            ✦ Teknologi Pakaian
          </span>
          <h1 className="font-extrabold text-5xl text-zinc-900 tracking-tight mb-4">
            Mengapa Bahan Kami{" "}
            <span className="text-gradient">Begitu Istimewa?</span>
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-base leading-relaxed">
            Kenyamanan luar biasa tidak terjadi secara kebetulan. Ini dirancang dengan cermat
            melalui serat benang combed dan proses finishing termutakhir yang telah disertifikasi internasional.
          </p>
        </div>
      </ScrollReveal>

      {/* MATERIAL CARDS GRID (6 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
        {materialCards.map((card, i) => (
          <ScrollReveal key={card.title} delay={i * 0.08} direction="up">
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group h-full">
              <div className="text-4xl mb-5">{card.icon}</div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-amber-600 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-full mb-3 inline-block">
                {card.accent}
              </span>
              <h3 className="font-extrabold text-lg text-zinc-900 mb-3 group-hover:text-amber-600 transition-colors duration-200">
                {card.title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{card.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* INTERACTIVE MATERIAL SHOWCASE */}
      <ScrollReveal direction="up">
        <div className="bg-white border border-zinc-200/50 rounded-3xl overflow-hidden shadow-sm mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Tab Controls & Content */}
            <div className="lg:col-span-7 p-8 md:p-12">
              <span className="inline-block text-xs uppercase tracking-widest text-amber-600 font-bold mb-3">
                ✦ Struktur Material
              </span>
              <h2 className="font-extrabold text-3xl text-zinc-900 mb-4">
                Lihat Komponen Detail Katun Fleece
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                Tekan tombol di bawah untuk melihat susunan struktur material hoodie premium kami dari tiga lapisan berbeda.
              </p>

              {/* Tab Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                {(Object.keys(tabsContent) as TabKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 border ${
                      activeTab === key
                        ? "bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-600/20"
                        : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    {tabsContent[key].icon}{" "}
                    {key === "outer" ? "Lapisan Luar" : key === "inner" ? "Fleece Dalam" : "Jahitan & Rib"}
                  </button>
                ))}
              </div>

              {/* Tab Content with AnimatePresence */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{tabsContent[activeTab].icon}</span>
                    <h4 className="font-extrabold text-lg text-zinc-900">
                      {tabsContent[activeTab].title}
                    </h4>
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {tabsContent[activeTab].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: Animated Microscope SVG */}
            <div className="lg:col-span-5 bg-zinc-900 flex items-center justify-center p-12 min-h-[300px] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-600/5 to-transparent" />
              <svg viewBox="0 0 200 200" className="w-full max-w-[280px]" xmlns="http://www.w3.org/2000/svg">
                {/* Microscope lens circle */}
                <circle cx="100" cy="100" r="88" fill="none" stroke="#27272a" strokeWidth="3" />
                <circle cx="100" cy="100" r="80" fill="#18181b" />

                {/* Animated threads in center - Outer layer lines */}
                <motion.path
                  d="M 28 70 Q 55 62 100 70 T 172 70"
                  stroke="#f59e0b"
                  strokeWidth="4"
                  fill="none"
                  animate={{ opacity: activeTab === "outer" ? [0.4, 1, 0.4] : 0.1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 28 88 Q 55 80 100 88 T 172 88"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  fill="none"
                  animate={{ opacity: activeTab === "outer" ? [0.3, 0.9, 0.3] : 0.08 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                />

                {/* Inner fleece wavy lines */}
                <motion.path
                  d="M 30 108 C 55 100, 75 116, 100 108 S 145 100, 170 108"
                  stroke="#10b981"
                  strokeWidth="4"
                  fill="none"
                  animate={{ opacity: activeTab === "inner" ? [0.4, 1, 0.4] : 0.1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                />
                <motion.path
                  d="M 30 124 C 55 116, 75 132, 100 124 S 145 116, 170 124"
                  stroke="#10b981"
                  strokeWidth="3"
                  fill="none"
                  animate={{ opacity: activeTab === "inner" ? [0.3, 0.9, 0.3] : 0.08 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                />

                {/* Zipper/stitch lines */}
                <motion.path
                  d="M 60 40 Q 65 100 60 160"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="6 4"
                  animate={{ opacity: activeTab === "zipper-part" ? [0.4, 1, 0.4] : 0.1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
                />
                <motion.path
                  d="M 100 38 Q 105 100 100 162"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="6 4"
                  animate={{ opacity: activeTab === "zipper-part" ? [0.5, 1, 0.5] : 0.1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                />
                <motion.path
                  d="M 140 40 Q 145 100 140 160"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="6 4"
                  animate={{ opacity: activeTab === "zipper-part" ? [0.4, 1, 0.4] : 0.1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
                />

                {/* Center glow dot */}
                <motion.circle
                  cx="100"
                  cy="100"
                  r="6"
                  fill={tabsContent[activeTab].color}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Label text */}
                <text x="100" y="178" textAnchor="middle" fontSize="9" fill="#71717a" fontFamily="monospace">
                  CROSS-SECTION PREVIEW
                </text>
              </svg>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* PROSES PRODUKSI DETAIL */}
      <ScrollReveal direction="up">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            ✦ Standar Kualitas
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
            Jaminan Kualitas <span className="text-gradient">Triple QC Pass</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          {
            step: "QC 1",
            title: "Inspeksi Bahan Baku",
            desc: "Setiap bale kain melewati pengujian GSM, kekuatan tensil, dan ketahanan warna sebelum masuk ke lantai produksi.",
            color: "from-amber-500/10 to-amber-600/5",
            border: "border-amber-500/20",
          },
          {
            step: "QC 2",
            title: "Pengecekan Penjahitan",
            desc: "Teknisi QC memeriksa setiap jahitan, kerapian rib, dan sambungan lengan menggunakan UV light detector untuk menemukan cacat tersembunyi.",
            color: "from-emerald-500/10 to-emerald-600/5",
            border: "border-emerald-500/20",
          },
          {
            step: "QC 3",
            title: "Final Finish & Pack",
            desc: "Produk jadi dicuci sekali lagi, dicek ulang kerapian bordir EZZE, dilipat dengan presisi, dikemas dalam dust bag, dan dikirim ke gudang siap ekspedisi.",
            color: "from-violet-500/10 to-violet-600/5",
            border: "border-violet-500/20",
          },
        ].map((item, i) => (
          <ScrollReveal key={item.step} delay={i * 0.1} direction="up">
            <div className={`bg-gradient-to-br ${item.color} border ${item.border} rounded-3xl p-7 h-full`}>
              <span className="font-extrabold text-3xl text-zinc-300 mb-4 block">{item.step}</span>
              <h3 className="font-extrabold text-lg text-zinc-900 mb-3">{item.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </motion.div>
  );
}
