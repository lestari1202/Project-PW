import { daftarProduk } from "@/data/produk";
import FilterProduk from "@/components/FilterProduk";

export default function KatalogProdukPage() {
  return (
    <div>
      <div className="text-center sm:text-left">
        <span className="inline-block rounded-full bg-[#f6d3e3]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#9d3c72] uppercase">
          Koleksi Kurasi
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#2b192e]">
          Katalog Produk
        </h1>
        <p className="mt-1 text-sm text-[#6e4f6d]">
          Saring berdasarkan kategori atau buka detail produk untuk cek stok dan
          estimasi ongkir.
        </p>
      </div>

      <FilterProduk daftarProduk={daftarProduk} />
    </div>
  );
}
