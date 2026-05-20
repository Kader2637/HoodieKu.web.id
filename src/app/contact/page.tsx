"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Apakah bisa memesan hoodie custom satuan?",
    answer: "Untuk custom teks logo sendiri menggunakan simulator Hoodie-Lab, minimal pemesanan adalah 12 pcs untuk efisiensi produksi sablon/bordir. Namun untuk koleksi standard EZZE, Anda dapat membeli secara satuan (retail).",
  },
  {
    id: 2,
    question: "Berapa lama proses pembuatan hoodie custom?",
    answer: "Proses produksi untuk custom hoodie berkisar antara 7 hingga 12 hari kerja sejak desain digital disetujui dan pembayaran uang muka (DP) dilakukan.",
  },
  {
    id: 3,
    question: "Bagaimana kebijakan garansi produk Hoodie ku?",
    answer: "Kami memberikan garansi 1 tahun penuh jika warna terbukti memudar secara ekstrem atau jahitan terlepas karena kesalahan produksi. Cukup hubungi customer service kami dengan menyertakan invoice pembelian.",
  },
  {
    id: 4,
    question: "Apakah bisa mengembalikan barang jika tidak cocok?",
    answer: "Ya, kami menyediakan garansi tukar ukuran gratis 1x dalam 7 hari sejak barang diterima. Barang harus dalam kondisi belum dicuci, belum dipakai, dan masih lengkap dengan tag serta kemasan asli.",
  },
  {
    id: 5,
    question: "Metode pembayaran apa saja yang diterima?",
    answer: "Kami menerima transfer bank BCA, Mandiri, BNI, dan BRI. Selain itu tersedia juga pembayaran via OVO, GoPay, DANA, ShopeePay, dan QRIS. Untuk pesanan grosir, tersedia opsi cicilan 3 bulan.",
  },
  {
    id: 6,
    question: "Apakah hoodie EZZE tersedia untuk luar pulau Jawa?",
    answer: "Tentu! Kami melayani pengiriman ke seluruh Indonesia menggunakan JNE, J&T, SiCepat, dan AnterAja. Untuk wilayah Papua dan Kalimantan pedalaman, estimasi pengiriman 5–7 hari kerja.",
  },
  {
    id: 7,
    question: "Bagaimana cara merawat hoodie agar tetap awet?",
    answer: "Cuci dengan air dingin atau suhu ruangan, jangan gunakan pemutih, keringkan dengan cara dijemur terbalik di tempat teduh (hindari sinar matahari langsung), dan setrika di suhu rendah atau uap. Hindari mesin pengering untuk menjaga kualitas fleece bagian dalam.",
  },
];

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("custom");
  const [message, setMessage] = useState("");

  const toggleFaq = (id: number) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setFormStatus({
        type: "error",
        message: "Silakan lengkapi semua bidang isian formulir.",
      });
      return;
    }

    setFormStatus({
      type: "success",
      message: `Terima kasih ${name}, pesan Anda tentang "${subject === "custom" ? "Custom Hoodie" : subject === "retail" ? "Pembelian Satuan" : subject === "partnership" ? "Partnership" : "Klaim Garansi"}" telah kami terima! Tim kami akan membalas via email dalam 2 jam kerja.`,
    });

    setName("");
    setEmail("");
    setMessage("");
  };

  const contactInfo = [
    { icon: "✉️", title: "Email Resmi", value: "hello@hoodieku.co.id" },
    { icon: "📍", title: "Showroom & Studio", value: "Jl. Boulevard Streetwear No. 88, Jakarta Selatan" },
    { icon: "📱", title: "WhatsApp CS", value: "+62 812-3456-7890" },
    { icon: "🕐", title: "Jam Operasional", value: "Senin – Sabtu, 09:00 – 21:00 WIB" },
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
            ✦ Ada Pertanyaan?
          </span>
          <h1 className="font-extrabold text-5xl text-zinc-900 tracking-tight mb-4">
            Hubungi Kami &{" "}
            <span className="text-gradient">FAQ</span>
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-base leading-relaxed">
            Lihat jawaban dari pertanyaan yang sering ditanyakan di bawah ini, atau langsung hubungi
            representatif kami di showroom resmi.
          </p>
        </div>
      </ScrollReveal>

      {/* FAQ + Form Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-32">
        {/* LEFT: FAQ */}
        <ScrollReveal direction="left" className="lg:col-span-6">
          <div>
            <h2 className="font-extrabold text-2xl text-zinc-900 mb-8">
              Pertanyaan yang Sering Diajukan
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <ScrollReveal key={faq.id} delay={i * 0.05} direction="left">
                  <div className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                    activeFaq === faq.id 
                      ? "border-amber-300 shadow-md" 
                      : "border-zinc-200/60 hover:border-zinc-300"
                  }`}>
                    <button
                      className="w-full flex items-center justify-between px-6 py-5 text-left"
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span className="font-bold text-sm text-zinc-900 pr-4">{faq.question}</span>
                      <motion.span
                        animate={{ rotate: activeFaq === faq.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-zinc-400 shrink-0 text-lg"
                      >
                        ▾
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {activeFaq === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 border-t border-zinc-100 pt-4">
                            <p className="text-zinc-600 text-sm leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* RIGHT: Contact Form */}
        <ScrollReveal direction="right" className="lg:col-span-6">
          <div className="card-glow p-8 sticky top-32">
            <h3 className="font-extrabold text-2xl text-zinc-900 mb-2">Kirim Pesan Langsung</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Tim kami akan menanggapi pesan Anda dalam waktu maksimal 2 jam kerja.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label htmlFor="cName" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="cName"
                  required
                  placeholder="Masukkan nama Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-400"
                />
              </div>
              <div>
                <label htmlFor="cEmail" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Alamat Email
                </label>
                <input
                  type="email"
                  id="cEmail"
                  required
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-400"
                />
              </div>
              <div>
                <label htmlFor="cSubject" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Subjek / Keperluan
                </label>
                <select
                  id="cSubject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200"
                >
                  <option value="custom">Pemesanan Custom Hoodie (EZZE)</option>
                  <option value="retail">Pertanyaan Pembelian Satuan</option>
                  <option value="partnership">Kerja Sama / Keagenan</option>
                  <option value="complaint">Klaim Garansi</option>
                </select>
              </div>
              <div>
                <label htmlFor="cMessage" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Pesan Anda
                </label>
                <textarea
                  id="cMessage"
                  rows={5}
                  required
                  placeholder="Tuliskan detail pertanyaan atau pesanan Anda..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 font-semibold text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all duration-200 placeholder:text-zinc-400 resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.96 }}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-widest shadow-lg shadow-amber-600/20 transition-colors duration-200"
              >
                Kirim Pesan Sekarang
              </motion.button>
            </form>

            {/* Form feedback */}
            <AnimatePresence>
              {formStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={`mt-6 p-5 rounded-2xl text-sm font-medium ${
                    formStatus.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                      : "bg-red-50 border border-red-200 text-red-700"
                  }`}
                >
                  {formStatus.message}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>

      {/* Contact Info Cards */}
      <ScrollReveal direction="up">
        <div className="text-center mb-14 pt-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/10 border border-amber-600/15 text-amber-700 font-bold text-xs uppercase tracking-widest mb-4">
            ✦ Informasi Kontak
          </span>
          <h2 className="font-extrabold text-4xl text-zinc-900 tracking-tight">
            Cara Lain <span className="text-gradient">Menghubungi Kami</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {contactInfo.map((info, i) => (
          <ScrollReveal key={info.title} delay={i * 0.08} direction="up">
            <div className="bg-white border border-zinc-200/60 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group text-center h-full">
              <div className="text-4xl mb-4">{info.icon}</div>
              <h4 className="font-extrabold text-base text-zinc-900 mb-2 group-hover:text-amber-600 transition-colors">{info.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{info.value}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* WhatsApp CTA */}
      <ScrollReveal direction="up">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-10 md:p-14 text-center border border-emerald-500 relative overflow-hidden mb-8">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-white/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="font-extrabold text-3xl text-white mb-3 tracking-tight">
              Butuh Respon Cepat?
            </h3>
            <p className="text-emerald-100 text-sm leading-relaxed max-w-md mx-auto mb-8">
              Langsung chat dengan tim customer service kami melalui WhatsApp.
              Tersedia setiap hari Senin–Sabtu, 09:00–21:00 WIB.
            </p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white hover:bg-emerald-50 active:scale-95 text-emerald-700 text-sm font-bold px-10 py-4 rounded-xl shadow-lg transition-all duration-200"
            >
              💬 Chat via WhatsApp
            </a>
          </div>
        </div>
      </ScrollReveal>
    </motion.div>
  );
}
