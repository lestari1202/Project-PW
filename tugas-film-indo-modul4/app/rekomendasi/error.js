"use client";

export default function ErrorRekomendasi({ error, reset }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center shadow-sm">
      <h2 className="text-lg font-bold text-rose-900">
        Gagal Memuat Data API Publik
      </h2>
      <p className="mt-1.5 text-sm text-rose-700">
        {error?.message || "Terjadi kesalahan saat mengambil data."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-xl bg-rose-800 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-900"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
