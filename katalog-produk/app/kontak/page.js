import Link from "next/link";

const jadwalOperasional = [
  {
    hari: "Senin – Jumat",
    jam: "09.00 – 17.00 WIB",
    status: "Buka",
    aktif: true,
  },
  {
    hari: "Sabtu",
    jam: "10.00 – 15.00 WIB",
    status: "Jam Terbatas",
    aktif: true,
  },
  {
    hari: "Minggu",
    jam: "Libur Layanan",
    status: "Tutup",
    aktif: false,
  },
];

const kanalKontak = [
  {
    ikon: "💬",
    label: "WhatsApp Admin",
    nilai: "0812-2345-6789",
    catatan: "Respon cepat saat jam operasional",
  },
  {
    ikon: "✉️",
    label: "Email Resmi",
    nilai: "halo@pastelmart.id",
    catatan: "Untuk kerja sama & pertanyaan katalog",
  },
  {
    ikon: "🌸",
    label: "Instagram",
    nilai: "@pastelmart.catalog",
    catatan: "Update koleksi & restock mingguan",
  },
];

export default function KontakPage() {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#f3baeb] bg-gradient-to-br from-[#faeef3] via-[#f6d3e3]/80 to-[#f3baeb] p-8 shadow-sm sm:p-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#9d3c72 0.8px, transparent 0.8px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative max-w-2xl">
          <span className="inline-block -rotate-1 rounded-md border border-[#9d3c72]/30 bg-white/90 px-3 py-1 text-[11px] font-bold tracking-widest text-[#9d3c72] uppercase shadow-2xs">
            ✿ Pusat Bantuan &amp; Layanan
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#2b192e] sm:text-4xl">
            Kontak &amp; Jam Layanan
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5f3d5e] sm:text-base">
            Punya pertanyaan seputar stok produk, pengiriman, atau detail item
            di PastelMart? Hubungi admin melalui kanal berikut sesuai jam
            layanan.
          </p>
        </div>
      </section>

      {/* Grid Dua Kolom: Jadwal & Kanal Kontak */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Kartu Jadwal Operasional */}
        <section className="rounded-3xl border border-[#f6d3e3] bg-white p-6 shadow-2xs sm:p-7">
          <div className="flex items-center justify-between border-b border-[#faeef3] pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#9d3c72] uppercase">
                Waktu Aktif
              </p>
              <h2 className="mt-0.5 font-serif text-xl font-bold text-[#2b192e]">
                Jam Operasional Admin
              </h2>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#faeef3] text-lg">
              🕒
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {jadwalOperasional.map((item) => (
              <div
                key={item.hari}
                className="flex items-center justify-between rounded-2xl border border-[#faeef3] bg-[#faeef3]/45 px-4 py-3.5"
              >
                <div>
                  <p className="text-sm font-bold text-[#2b192e]">
                    {item.hari}
                  </p>
                  <p className="text-xs text-[#6e4f6d]">{item.jam}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    item.aktif
                      ? "bg-white text-[#9d3c72] ring-1 ring-[#f3baeb]"
                      : "bg-white/80 text-[#7c587a] ring-1 ring-[#f6d3e3]"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Kartu Kanal Hubungi Kami */}
        <section className="rounded-3xl border border-[#f6d3e3] bg-white p-6 shadow-2xs sm:p-7">
          <div className="flex items-center justify-between border-b border-[#faeef3] pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#9d3c72] uppercase">
                Jalur Komunikasi
              </p>
              <h2 className="mt-0.5 font-serif text-xl font-bold text-[#2b192e]">
                Hubungi Kami
              </h2>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#faeef3] text-lg">
              💌
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {kanalKontak.map((kanal) => (
              <div
                key={kanal.label}
                className="flex items-start gap-3.5 rounded-2xl border border-[#faeef3] bg-white px-4 py-3.5 transition hover:border-[#f3baeb] hover:bg-[#faeef3]/35"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#faeef3] to-[#f6d3e3] text-lg">
                  {kanal.ikon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-wide text-[#9d3c72] uppercase">
                    {kanal.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#2b192e]">
                    {kanal.nilai}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e4f6d]">
                    {kanal.catatan}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer Note / Aksi Cepat */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#f3baeb] bg-gradient-to-r from-[#faeef3] to-[#f6d3e3]/75 px-6 py-5 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-[#5f3d5e] sm:text-sm">
          Ingin mengecek daftar barang dan status stok terlebih dahulu sebelum
          menghubungi admin?
        </p>
        <Link
          href="/produk"
          className="shrink-0 rounded-full bg-[#9d3c72] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#822d5d]"
        >
          Ke Katalog Produk &rarr;
        </Link>
      </section>
    </div>
  );
}
