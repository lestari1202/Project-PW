import Link from "next/link";
import { daftarProduk } from "@/data/produk";

export default function HomePage() {
  const produkUnggulan = daftarProduk.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section rata tengah */}
      <section className="relative overflow-hidden rounded-3xl border border-[#f3baeb] bg-gradient-to-br from-[#faeef3] via-[#f6d3e3]/80 to-[#f3baeb] px-6 py-10 sm:px-12 sm:py-12 shadow-sm">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#9d3c72 0.8px, transparent 0.8px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-block -rotate-1 rounded-md border border-[#9d3c72]/30 bg-white/90 px-3 py-1 text-[11px] font-bold tracking-widest text-[#9d3c72] uppercase shadow-2xs">
            ✿ Personal Lookbook &amp; Catalog
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#2b192e] sm:text-4xl">
            Kurasi Barang Estetik untuk Meja &amp; Hari-Harimu
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5f3d5e] sm:text-base">
            Dikurasi khusus dengan nuansa lembut, detail fungsional, dan catatan
            stok yang transparan sebelum kamu pilih item favoritmu.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/produk"
              className="rounded-full bg-[#9d3c72] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#822d5d]"
            >
              Buka Katalog Lengkap &rarr;
            </Link>
            <Link
              href="/kontak"
              className="rounded-full border border-[#9d3c72]/30 bg-white/85 px-5 py-3 text-sm font-semibold text-[#9d3c72] transition hover:bg-white"
            >
              Tanya Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9d3c72] uppercase">
              Pilihan Terkurasi
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#2b192e]">
              Produk Unggulan
            </h2>
          </div>
          <Link
            href="/produk"
            className="text-sm font-semibold text-[#9d3c72] hover:underline"
          >
            Semua Produk &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {produkUnggulan.map((produk, idx) => (
            <Link
              key={produk.id}
              href={`/produk/${produk.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#f6d3e3] bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:border-[#f3baeb] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#9d3c72]">
                    NO. 0{idx + 1}
                  </span>
                  <span className="rounded-full bg-[#faeef3] px-3 py-1 text-xs font-medium text-[#9d3c72]">
                    {produk.kategori}
                  </span>
                </div>

                {/* Ikon di tengah kartu */}
                <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#faeef3] to-[#f6d3e3] text-3xl transition group-hover:scale-105">
                  {produk.ikon}
                </div>

                <h3 className="mt-4 text-center text-base font-bold text-[#2b192e] group-hover:text-[#9d3c72]">
                  {produk.nama}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-center text-xs leading-relaxed text-[#6e4f6d]">
                  {produk.deskripsi}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#faeef3] pt-4">
                <span className="text-sm font-bold text-[#2b192e]">
                  {produk.harga}
                </span>
                <span className="text-xs font-semibold text-[#9d3c72] transition group-hover:translate-x-0.5">
                  Lihat Detail &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
