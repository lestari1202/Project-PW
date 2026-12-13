export default function LoadingRekomendasi() {
  return (
    <section className="space-y-5">
      <p className="text-sm font-semibold text-pink-900 animate-pulse">
        Memuat data rekomendasi dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-36 rounded-2xl border border-pink-200 bg-pink-100/70 animate-pulse"
          />
        ))}
      </div>
    </section>
  );
}
