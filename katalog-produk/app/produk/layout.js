export default function ProdukLayout({ children }) {
  return (
    <section className="space-y-7">
      <div className="relative overflow-hidden rounded-2xl border border-[#f3baeb] bg-gradient-to-r from-[#faeef3] via-[#f6d3e3]/80 to-[#f3baeb]/70 px-6 py-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#2b192e]">
            ✦ Promo Mahasiswa — Gratis ongkir area Bandung untuk pembelian
            minimal 2 produk
          </p>
          <span className="rounded-full bg-white/85 px-3 py-0.5 text-[11px] font-semibold text-[#9d3c72]">
            Nested Layout Active
          </span>
        </div>
        <p className="mt-1 text-xs text-[#6e4f6d]">
          Banner ini dirender dari{" "}
          <code className="rounded bg-white/70 px-1.5 py-0.5 font-mono text-[11px] text-[#9d3c72]">
            app/produk/layout.js
          </code>{" "}
          sehingga tetap muncul di katalog maupun halaman detail produk.
        </p>
      </div>
      {children}
    </section>
  );
}
