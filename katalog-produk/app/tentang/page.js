import Link from "next/link";

const keunggulanList = [
  {
    nomor: "01",
    judul: "Kurasi Estetik & Fungsional",
    teks: "Dipilih khusus untuk kebutuhan belajar, meja kerja, dan gaya harian yang rapi.",
  },
  {
    nomor: "02",
    judul: "Stok & Harga Transparan",
    teks: "Status ketersediaan diperbarui jelas agar kamu bisa mengecek item sebelum memilih.",
  },
  {
    nomor: "03",
    judul: "Pengemasan Aman & Rapi",
    teks: "Dikemas dengan perlindungan ekstra untuk pengiriman lokal maupun luar kota.",
  },
];

export default function TentangPage() {
  return (
    <div className="space-y-8">
      {/* Header Editorial */}
      <section className="relative overflow-hidden rounded-3xl border border-[#f3baeb] bg-gradient-to-br from-[#faeef3] via-[#f6d3e3]/75 to-[#f3baeb]/80 p-8 sm:p-10 shadow-2xs">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#9d3c72] uppercase">
            ✿ Cerita &amp; Kurasi
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#2b192e] sm:text-4xl">
            Tentang PastelMart
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5f3d5e] sm:text-base">
            PastelMart hadir sebagai katalog kurasi bernuansa lembut yang
            menggabungkan perlengkapan meja kerja, gadget pendukung, dan
            aksesoris harian dalam satu tampilan yang tenang dan terorganisir.
          </p>
        </div>
      </section>

      {/* Tiga Poin Bernomor */}
      <section className="grid gap-5 md:grid-cols-3">
        {keunggulanList.map((item) => (
          <div
            key={item.nomor}
            className="rounded-2xl border border-[#f6d3e3] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#f3baeb]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#faeef3] to-[#f6d3e3] font-mono text-xs font-bold text-[#9d3c72]">
              {item.nomor}
            </span>
            <h2 className="mt-4 font-serif text-lg font-bold text-[#2b192e]">
              {item.judul}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6e4f6d]">
              {item.teks}
            </p>
          </div>
        ))}
      </section>

      {/* Panel Lokasi & Tombol Aksi */}
      <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#f6d3e3] bg-white/90 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#9d3c72] uppercase">
            Titik Pengambilan &amp; Domisili
          </span>
          <h2 className="mt-1 font-serif text-xl font-bold text-[#2b192e]">
            Pickup Point Bandung
          </h2>
          <p className="mt-1 text-sm text-[#6e4f6d]">
            Jl. Dr. Setiabudi No. 193, Sukasari, Kota Bandung, Jawa Barat.
          </p>
        </div>

        <Link
          href="/produk"
          className="shrink-0 rounded-full bg-[#9d3c72] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#822d5d]"
        >
          Jelajahi Katalog &rarr;
        </Link>
      </section>
    </div>
  );
}
