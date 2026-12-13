import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl">
      <section className="relative overflow-hidden rounded-3xl border border-[#f3baeb] bg-gradient-to-br from-[#faeef3] via-[#f6d3e3]/75 to-[#f3baeb]/80 px-6 py-12 text-center shadow-sm sm:px-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#9d3c72 0.8px, transparent 0.8px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative flex flex-col items-center">
          <span className="inline-block -rotate-1 rounded-md border border-[#9d3c72]/30 bg-white/90 px-3 py-1 text-[11px] font-bold tracking-widest text-[#9d3c72] uppercase">
            ✿ Rute Tidak Ditemukan
          </span>

          <p className="mt-4 font-serif text-5xl font-bold text-[#9d3c72]">
            404
          </p>

          <h1 className="mt-2 font-serif text-2xl font-bold text-[#2b192e]">
            Halaman atau Produk Tidak Ditemukan
          </h1>

          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5f3d5e]">
            Alamat yang kamu buka tidak tersedia atau produk yang dicari tidak
            ada di katalog PastelMart.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/produk"
              className="rounded-full bg-[#9d3c72] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#822d5d]"
            >
              Kembali ke Katalog &rarr;
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#9d3c72]/30 bg-white/85 px-5 py-3 text-sm font-semibold text-[#9d3c72] transition hover:bg-white"
            >
              Ke Beranda
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
