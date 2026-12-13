"use client";

import { useState } from "react";
import Link from "next/link";

const kategoriList = ["Semua", "Elektronik", "Fashion", "Aksesoris"];

export default function FilterProduk({ daftarProduk }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [wishlist, setWishlist] = useState([]);

  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const produkTersaring =
    kategoriAktif === "Semua"
      ? daftarProduk
      : daftarProduk.filter((item) => item.kategori === kategoriAktif);

  return (
    <div className="mt-7 space-y-7">
      {/* Baris Filter Kategori & Wishlist */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#f6d3e3] bg-white/80 p-3 backdrop-blur-xs">
        <div className="flex flex-wrap gap-1.5">
          {kategoriList.map((kategori) => {
            const aktif = kategoriAktif === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setKategoriAktif(kategori)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  aktif
                    ? "bg-gradient-to-r from-[#9d3c72] to-[#b84a89] text-white shadow-xs"
                    : "text-[#5f3d5e] hover:bg-[#faeef3]"
                }`}
              >
                {kategori}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pr-1">
          <span className="text-xs text-[#6e4f6d]">
            Menampilkan <strong>{produkTersaring.length}</strong> item
          </span>
          <span className="rounded-full border border-[#f3baeb] bg-[#faeef3] px-3.5 py-1 text-xs font-semibold text-[#9d3c72]">
            ♥ Favorit: {wishlist.length}
          </span>
        </div>
      </div>

      {/* Grid Kartu Produk */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {produkTersaring.map((produk, index) => {
          const disukai = wishlist.includes(produk.id);
          return (
            <article
              key={produk.id}
              className="group relative flex flex-col justify-between rounded-3xl border border-[#f6d3e3] bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#f3baeb] hover:shadow-md"
            >
              <div>
                {/* Baris Atas: Nomor Urut, Kategori & Tombol Wishlist */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#9d3c72]">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-[#faeef3] px-2.5 py-0.5 text-[11px] font-medium text-[#7c587a]">
                      {produk.kategori}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(produk.id)}
                    aria-label="Simpan ke wishlist"
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-sm transition ${
                      disukai
                        ? "border-[#9d3c72] bg-[#9d3c72] text-white"
                        : "border-[#f6d3e3] bg-[#faeef3]/70 text-[#9d3c72] hover:bg-[#f6d3e3]"
                    }`}
                  >
                    {disukai ? "♥" : "♡"}
                  </button>
                </div>

                {/* Ikon Produk di Tengah */}
                <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f3baeb] bg-gradient-to-br from-[#faeef3] to-[#f6d3e3] text-4xl shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  {produk.ikon}
                </div>

                {/* Judul, Deskripsi & Badge Stok di Tengah */}
                <h2 className="mt-5 text-center font-serif text-lg font-bold text-[#2b192e] group-hover:text-[#9d3c72]">
                  {produk.nama}
                </h2>

                <div className="mt-2 flex justify-center">
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                      produk.stok === "Tersedia"
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                        : produk.stok === "Stok Terbatas"
                          ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {produk.stok}
                  </span>
                </div>

                <p className="mt-3 line-clamp-2 text-center text-xs leading-relaxed text-[#6e4f6d]">
                  {produk.deskripsi}
                </p>
              </div>

              {/* Footer Kartu: Pill Harga & Tombol Detail */}
              <div className="mt-6 flex items-center justify-between border-t border-[#faeef3] pt-4">
                <span className="rounded-full bg-[#faeef3] px-3.5 py-1.5 text-xs font-bold text-[#9d3c72]">
                  {produk.harga}
                </span>

                <Link
                  href={`/produk/${produk.id}`}
                  className="rounded-full bg-[#9d3c72] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#f6d3e3]"
                >
                  Detail &rarr;
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
