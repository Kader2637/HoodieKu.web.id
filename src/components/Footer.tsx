"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Terima kasih telah berlangganan! Info promo menarik akan dikirimkan ke email Anda.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-white border-t border-zinc-200/50 pt-16 text-zinc-600">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">
        <div className="flex flex-col">
          <Link href="/" className="font-bold text-xl tracking-tight text-zinc-900">
            <span className="text-amber-600">H</span>oodie ku<span className="text-amber-600">.</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-zinc-500 max-w-[280px]">
            Menciptakan standar kenyamanan baru untuk gaya kasual harian Anda dengan label eksklusif EZZE.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="#" className="w-9 h-9 rounded-lg border border-zinc-200 hover:border-amber-600 hover:text-amber-600 flex items-center justify-center transition-all duration-200" aria-label="Instagram">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-lg border border-zinc-200 hover:border-amber-600 hover:text-amber-600 flex items-center justify-center transition-all duration-200" aria-label="TikTok">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.03 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.21-.42-.45-.6-.71-.11 1.71-.89 3.32-2.17 4.47-1.43 1.27-3.38 1.93-5.3 1.78-2.44-.19-4.67-1.77-5.59-4.05-.97-2.41-.42-5.26 1.41-7.1 1.67-1.68 4.22-2.28 6.46-1.54.12-2.13.06-4.27.08-6.42zm-1.01 7.15c-1.28-.06-2.56.62-3.18 1.73-.67 1.2-.55 2.79.31 3.86.85 1.07 2.3 1.51 3.59 1.13 1.18-.35 2.11-1.42 2.33-2.64.12-1.07.03-2.15.06-3.23-1.01-.13-2.11-.75-2.61-1.69-.17-.32-.32-.67-.42-1.02-.03.65-.05 1.3-.08 1.96z" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-lg border border-zinc-200 hover:border-amber-600 hover:text-amber-600 flex items-center justify-center transition-all duration-200" aria-label="YouTube">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">Menu Navigasi</h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-amber-600 transition-all duration-200">Beranda</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-600 transition-all duration-200">Tentang Kami</Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-amber-600 transition-all duration-200">Koleksi</Link>
            </li>
            <li>
              <Link href="/material" className="hover:text-amber-600 transition-all duration-200">Bahan & Teknologi</Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">Fitur & Layanan</h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link href="/size-guide" className="hover:text-amber-600 transition-all duration-200">Kalkulator Ukuran</Link>
            </li>
            <li>
              <Link href="/hoodie-lab" className="hover:text-amber-600 transition-all duration-200">Hoodie-Lab Custom</Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-amber-600 transition-all duration-200">Testimoni Pembeli</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-600 transition-all duration-200">FAQ & Kontak</Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">Dapatkan Info Promo</h4>
          <p className="text-sm leading-relaxed text-zinc-500">
            Daftarkan email Anda untuk info diskon eksklusif dan perilisan edisi terbatas EZZE.
          </p>
          <form className="flex gap-2 mt-2 w-full" onSubmit={handleNewsletterSubmit}>
            <input 
              type="email" 
              placeholder="Email Anda" 
              required 
              className="flex-1 bg-zinc-100 border border-zinc-200 hover:border-zinc-300 focus:border-amber-600 focus:bg-white outline-none rounded-lg px-3.5 py-2.5 text-sm text-zinc-900 transition-all duration-200"
            />
            <button 
              type="submit" 
              className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white flex items-center justify-center w-11 h-11 rounded-lg shrink-0 transition-all duration-200"
              aria-label="Subscribe"
            >
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-zinc-200/50 py-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>&copy; {new Date().getFullYear()} Hoodie ku. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-600 transition-all duration-200">Kebijakan Privasi</a>
            <a href="#" className="hover:text-amber-600 transition-all duration-200">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
