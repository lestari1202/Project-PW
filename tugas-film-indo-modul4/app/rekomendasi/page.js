import Link from "next/link";

export default async function RekomendasiPublikPage() {
  const res = await fetch("https://dummyjson.com/recipes?limit=6", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data rekomendasi dari API publik.");
  }

  const hasil = await res.json();
  const daftarItem = hasil.recipes || [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-pink-200 bg-white/90 p-5 shadow-sm">
        <div>
          <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-pink-800">
            SERVER COMPONENT • API PUBLIK
          </span>
          <h1 className="mt-2 text-2xl font-bold text-stone-900">
            Camilan &amp; Suasana Nonton (API Publik)
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Diambil langsung di server menggunakan async/await &amp; fetch()
            dari dummyjson.com/recipes
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl bg-pink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-800"
        >
          ← Kembali ke Katalog Film
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {daftarItem.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:border-pink-300"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-pink-800">
                <span className="rounded-full bg-pink-50 px-2.5 py-0.5">
                  {item.cuisine}
                </span>
                <span>★ {item.rating}</span>
              </div>
              <h2 className="mt-2.5 text-base font-bold text-stone-900">
                {item.name}
              </h2>
              <p className="mt-1.5 text-xs text-stone-600">
                Waktu siap: {item.prepTimeMinutes} menit • Tingkat:{" "}
                {item.difficulty}
              </p>
            </div>
            <p className="mt-4 border-t border-pink-100 pt-2.5 text-xs text-stone-500">
              Cocok disiapkan saat maraton film Komedi &amp; Horor.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
