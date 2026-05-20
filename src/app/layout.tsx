import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hoodie ku. | Premium Streetwear & Custom Hoodie",
  description: "Hoodie ku. adalah produsen hoodie premium berkualitas tinggi dengan kenyamanan ekstra, gaya modern, dan fitur custom Hoodie-Lab interaktif. Temukan koleksi terbaikmu dengan teks eksklusif EZZE.",
  keywords: ["hoodie premium", "hoodie ku", "custom hoodie", "EZZE", "streetwear indonesia", "cotton fleece 330 gsm", "size guide hoodie"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main className="main-wrapper pt-24 md:pt-28 pb-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
