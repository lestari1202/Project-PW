import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata = {
  title: "PastelMart — Curated Aesthetic Goods",
  description:
    "Katalog produk pilihan bernuansa pastel dengan Next.js 16 App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-[#f6d3e3] bg-white/80 py-6 text-center text-xs tracking-wide text-[#7c587a] backdrop-blur">
          PastelMart &copy; 2026 &middot; Curated Aesthetic Catalog &middot;
          Praktikum Web Modul 3
        </footer>
      </body>
    </html>
  );
}
