"use client";

import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  review: string;
  avatarLetter: string;
  avatarColor: string;
  role: string;
  product: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Reza Rahardian",
    rating: 5,
    review: "Beneran tebal banget bahannya! Gak heran sih dibilang Heavyweight Cotton Fleece. Jahitannya juga rapi parah, bagian dalemnya lembut banget gak bikin gatal. Plus tulisan EZZE-nya elegan abis!",
    avatarLetter: "R",
    avatarColor: "#3b82f6",
    role: "Verified Buyer",
    product: "Classic Signature Black",
  },
  {
    id: 2,
    name: "Amanda Manopo",
    rating: 5,
    review: "Paling suka sama model oversized sage green-nya. Bahannya sejuk dipakai pas siang hari, tapi pas malam bener-bener anget. Tulisan EZZE di dada bikin look keliatan mewah ala streetwear luar negeri.",
    avatarLetter: "A",
    avatarColor: "#a855f7",
    role: "Verified Buyer",
    product: "Oversized Sage Green",
  },
  {
    id: 3,
    name: "Daniel Aditya",
    rating: 5,
    review: "Nyoba bikin hoodie custom buat tim kantor lewat Hoodie-Lab di website. Proses gampang, CS via WA gercep, hasil bordirnya solid banget. Font EZZE-nya beneran presisi. Next order lagi sih.",
    avatarLetter: "D",
    avatarColor: "#d97706",
    role: "Corporate Buyer",
    product: "Custom Hoodie-Lab Order",
  },
  {
    id: 4,
    name: "Siti Nurhaliza",
    rating: 5,
    review: "Saya beli yang off-white, tadinya takut nerawang karena warna putih gading. Tapi pas barangnya sampai, kaget banget ternyata tebal dan mantap bahannya, tidak tembus pandang sama sekali. Rekomendasi!",
    avatarLetter: "S",
    avatarColor: "#ec4899",
    role: "Verified Buyer",
    product: "Minimalist Off-White",
  },
  {
    id: 5,
    name: "Budi Santoso",
    rating: 4,
    review: "Model zipper crimson merahnya oke punya. Ritsleting logamnya solid banget dan gampang ditarik, tidak macet. Sangat worth it untuk harga segini dibanding brand streetwear luar.",
    avatarLetter: "B",
    avatarColor: "#3b82f6",
    role: "Verified Buyer",
    product: "Sporty Crimson Zipper",
  },
  {
    id: 6,
    name: "Fuji An",
    rating: 5,
    review: "Gak pernah nyesel langganan di Hoodie ku. Yang dusty pink lucu parah warnanya pas di badan, soft banget! Cocok buat OOTD nongkrong sore di kafe. Temen-temen saya pada nanya beli di mana.",
    avatarLetter: "F",
    avatarColor: "#a855f7",
    role: "Verified Buyer",
    product: "Dusty Pink Oversized",
  },
  {
    id: 7,
    name: "Kevin Sanjaya",
    rating: 5,
    review: "Bahannya fleksibel banget buat dipakai pemanasan olahraga bulutangkis. Hangat tapi sirkulasi udaranya oke, tidak pengap sama sekali. Sangat awet dicuci berkali-kali.",
    avatarLetter: "K",
    avatarColor: "#059669",
    role: "Verified Buyer",
    product: "Heavy Heather Grey",
  },
  {
    id: 8,
    name: "Tasya Farasya",
    rating: 5,
    review: "Jatuh cinta sama moka oversized-nya! Tekstur katun fleecenya bener-bener premium, gak rontok bulunya pas dicuci pertama kali. Warnanya juga mewah banget untuk earth tone look.",
    avatarLetter: "T",
    avatarColor: "#d97706",
    role: "Verified Buyer",
    product: "Rich Mocha Oversized",
  },
  {
    id: 9,
    name: "Gibran Rakabuming",
    rating: 5,
    review: "Pemesanan custom hoodie lewat Hoodie-Lab untuk seragam komunitas motor saya sangat memuaskan. Estimasi harga grosirnya jelas dan proses pengerjaannya tepat waktu. Sukses terus untuk brand lokal!",
    avatarLetter: "G",
    avatarColor: "#ec4899",
    role: "Community Leader",
    product: "Custom Hoodie-Lab Order",
  },
];

const stats = [
  { value: "50,000+", label: "Pelanggan Puas" },
  { value: "4.9/5", label: "Rating Rata-rata" },
  { value: "98%", label: "Repeat Order Rate" },
  { value: "12,000+", label: "Custom Orders" },
];

export default function Testimonials() {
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
            ✦ Ulasan Komunitas (9 Ulasan)
          </span>
          <h1 className="font-extrabold text-5xl text-zinc-900 tracking-tight mb-4">
            Mereka yang Telah{" "}
            <span className="text-gradient">Merasakan HOODIE-KU</span>
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-base leading-relaxed">
            Bergabunglah dengan puluhan ribu pecinta kenyamanan di seluruh Indonesia yang telah
            memakai produk asli dari Hoodie ku.
          </p>
        </div>
      </ScrollReveal>

      {/* Stats Bar */}
      <ScrollReveal direction="up">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 bg-white border border-zinc-200/60 rounded-3xl p-8 shadow-sm">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-extrabold text-3xl text-zinc-900 mb-1">{stat.value}</p>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Testimonial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
        {testimonials.map((t, i) => (
          <ScrollReveal key={t.id} delay={i * 0.07} direction="up">
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(217, 119, 6, 0.08)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white border border-zinc-200/60 rounded-3xl p-7 h-full flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <span key={si} className={`text-lg ${si < t.rating ? "text-amber-500" : "text-zinc-200"}`}>
                      ★
                    </span>
                  ))}
                </div>

                {/* Review text */}
                <p className="text-zinc-600 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.review}&rdquo;
                </p>

                {/* Product badge */}
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-amber-600 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-full mb-5">
                  {t.product}
                </span>
              </div>

              {/* Reviewer info */}
              <div className="flex items-center gap-3 border-t border-zinc-100 pt-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: t.avatarColor }}
                >
                  {t.avatarLetter}
                </div>
                <div>
                  <p className="font-bold text-sm text-zinc-900">{t.name}</p>
                  <p className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                    <span className="text-emerald-500">✓</span> {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>

      {/* CTA Section */}
      <ScrollReveal direction="up">
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 rounded-3xl p-10 md:p-16 text-center border border-zinc-800 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="font-extrabold text-3xl md:text-4xl text-white mb-4 tracking-tight">
              Ingin Jadi Bagian dari Cerita Ini?
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-lg mx-auto mb-8">
              Bergabunglah dengan 50.000+ pelanggan yang telah merasakan kenyamanan luar biasa dari Hoodie ku.
              Pesan sekarang dan rasakan sendiri bedanya!
            </p>
            <a
              href="/collections"
              className="inline-block bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-sm font-bold px-10 py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all duration-200"
            >
              Jelajahi Koleksi EZZE
            </a>
          </div>
        </div>
      </ScrollReveal>
    </motion.div>
  );
}
