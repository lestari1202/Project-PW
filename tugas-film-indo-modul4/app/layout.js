// app/layout.js
import Link from "next/link"; // Import komponen Link Next.js untuk navigasi antar halaman
import "./globals.css"; // Import stylesheet global dan Tailwind CSS

// Metadata halaman aplikasi
export const metadata = {
  title: "Katalog Film Indonesia (Komedi & Horor) - Modul 4",
  description:
    "Tugas Terstruktur Praktikum Web Modul 4: Data Fetching & Route Handlers API",
};

// Layout utama pembungkus seluruh halaman di folder app/
export default function RootLayout({ children }) {
  return (
    <html lang="id" className="overflow-x-hidden">
      {/* Background utama pink muda lembut (#faeef3 -> #f6d3e3) tanpa overflow horizontal */}
      <body className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#faeef3] via-[#f6d3e3]/60 to-[#faeef3] text-stone-900">
        {/* Bilah navigasi atas */}
        <nav className="border-b border-pink-200/80 bg-[#faeef3]/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            {/* Brand / judul aplikasi */}
            <span className="text-base font-extrabold tracking-tight text-[#9d3c72]">
              SinemaIndo • Komedi &amp; Horor
            </span>

            {/* Tautan navigasi halaman & endpoint JSON */}
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-stone-800">
              <Link href="/" className="hover:text-[#9d3c72]">
                Katalog Film
              </Link>
              <Link href="/rekomendasi" className="hover:text-[#9d3c72]">
                API Publik
              </Link>
              <Link
                href="/api/film"
                target="_blank"
                className="rounded-full bg-[#f6d3e3] px-3.5 py-1 text-xs font-bold text-[#9d3c72] hover:bg-[#f3baeb]"
              >
                JSON /api/film
              </Link>
            </div>
          </div>
        </nav>

        {/* Konten utama tiap rute */}
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
