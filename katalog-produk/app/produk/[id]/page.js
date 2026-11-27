import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarProduk } from "@/data/produk";

export function generateStaticParams() {
  return daftarProduk.map((produk) => ({ id: produk.id }));
}

export default async function DetailProdukPage({ params }) {
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/produk"
        className="inline-block text-sm font-medium text-rose-700 hover:underline"
      >
        &larr; Kembali ke Katalog Produk
      </Link>

      <article className="rounded-2xl border border-rose-100 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-rose-50 text-4xl">
            {produk.ikon}
          </div>
          <div>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
              {produk.kategori}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {produk.nama}
            </h1>
            <p className="mt-1 text-lg font-bold text-rose-600">
              {produk.harga}
            </p>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-slate-700">
          {produk.deskripsi}
        </p>

        <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <strong className="text-slate-800">Status Ketersediaan:</strong>{" "}
          {produk.stok}
        </div>
      </article>
    </div>
  );
}
