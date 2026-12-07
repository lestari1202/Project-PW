import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Gagal mengambil detail resep dari API publik.");
  }

  const resep = await res.json();

  return (
    <article className="mx-auto max-w-2xl rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div>
          <span className="text-xs font-bold uppercase text-stone-500">
            {resep.cuisine}
          </span>
          <h1 className="text-2xl font-bold text-stone-900">{resep.name}</h1>
        </div>
        <Link
          href="/inspirasi"
          className="text-sm font-semibold underline text-stone-700"
        >
          ← Kembali ke Daftar
        </Link>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-semibold text-stone-600">
        <span>Persiapan: {resep.prepTimeMinutes} menit</span>
        <span>•</span>
        <span>Memasak: {resep.cookTimeMinutes} menit</span>
        <span>•</span>
        <span>Level: {resep.difficulty}</span>
        <span>•</span>
        <span>Rating: ★ {resep.rating}</span>
      </div>

      <div>
        <h2 className="mb-2 text-base font-bold text-stone-900">
          Daftar Bahan (Ingredients):
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-stone-700">
          {resep.ingredients?.map((bahan, index) => (
            <li key={index}>{bahan}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
