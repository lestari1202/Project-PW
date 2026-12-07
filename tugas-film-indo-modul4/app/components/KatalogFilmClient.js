"use client";

import { useEffect, useState } from "react";

// Daftar opsi filter genre pada toolbar katalog
const GENRE_FILTER = ["Semua", "Komedi", "Horor"];

export default function KatalogFilmClient() {
  // State data utama, pencarian, dan filter genre
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState("");
  const [filterGenre, setFilterGenre] = useState("Semua");

  // State input untuk form tambah film baru
  const [judul, setJudul] = useState("");
  const [genre, setGenre] = useState("Komedi");
  const [tahun, setTahun] = useState("");
  const [durasiMenit, setDurasiMenit] = useState("");

  // State inline edit durasi film (PATCH /api/film/[id])
  const [editId, setEditId] = useState(null);
  const [durasiBaru, setDurasiBaru] = useState("");

  // State status loading serta pesan feedback error atau sukses
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  // Mengambil data film dari Route Handler GET /api/film berdasarkan kata kunci & genre
  async function muatFilm(kata = cari, gnr = filterGenre) {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (gnr !== "Semua") params.set("genre", gnr);

      const res = await fetch(`/api/film?${params.toString()}`);
      if (!res.ok) throw new Error("Gagal memuat daftar film.");
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Memuat daftar film awal saat komponen pertama kali dirender di browser
  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch("/api/film");
        if (!res.ok) throw new Error("Gagal memuat daftar film.");
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  // Menambahkan film baru melalui POST /api/film
  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    const res = await fetch("/api/film", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        judul,
        genre,
        tahun: Number(tahun),
        durasiMenit: Number(durasiMenit),
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menambahkan film.");
      return;
    }

    // Reset form setelah sukses lalu muat ulang daftar sesuai filter aktif
    setJudul("");
    setTahun("");
    setDurasiMenit("");
    setPesanSukses(json.pesan || "Film berhasil ditambahkan.");
    muatFilm(cari, filterGenre);
  }

  // Mengubah status tayang/arsip film melalui PATCH /api/film/[id]
  async function handleToggleTayang(film) {
    setPesanError("");
    setPesanSukses("");

    const res = await fetch(`/api/film/${film.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tayang: !film.tayang }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal memperbarui status tayang.");
      return;
    }

    setPesanSukses(`Status "${film.judul}" diperbarui.`);
    muatFilm(cari, filterGenre);
  }

  // Menyimpan perubahan durasi film (menit) melalui PATCH /api/film/[id]
  async function handleSimpanDurasi(id) {
    setPesanError("");
    setPesanSukses("");

    const durasi = Number(durasiBaru);
    if (!Number.isInteger(durasi) || durasi <= 0) {
      setPesanError("Durasi baru harus berupa bilangan bulat lebih dari 0.");
      return;
    }

    const res = await fetch(`/api/film/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ durasiMenit: durasi }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal memperbarui durasi.");
      return;
    }

    setEditId(null);
    setDurasiBaru("");
    setPesanSukses("Durasi film berhasil diperbarui.");
    muatFilm(cari, filterGenre);
  }

  // Menghapus film berdasarkan ID melalui DELETE /api/film/[id]
  async function handleHapus(id, judulFilm) {
    setPesanError("");
    setPesanSukses("");

    const res = await fetch(`/api/film/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menghapus film.");
      return;
    }

    setPesanSukses(`Film "${judulFilm}" berhasil dihapus.`);
    muatFilm(cari, filterGenre);
  }

  // Nilai rekapitulasi singkat untuk kartu statistik di header
  const jumlahKomedi = daftarFilm.filter((f) => f.genre === "Komedi").length;
  const jumlahHoror = daftarFilm.filter((f) => f.genre === "Horor").length;
  const jumlahTayang = daftarFilm.filter((f) => f.tayang).length;

  return (
    <div className="space-y-6">
      {/* Banner judul & ringkasan jumlah film */}
      <div className="overflow-hidden rounded-3xl border border-pink-200/90 bg-white shadow-md shadow-pink-950/5">
        <div className="h-2 w-full bg-gradient-to-r from-[#9d3c72] via-[#e27bb1] to-[#f3baeb]" />
        <div className="flex flex-wrap items-end justify-between gap-5 p-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#faeef3] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#9d3c72] ring-1 ring-pink-200">
              <span>MODUL 4 • NEXT.JS 16 REST API</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
              Katalog Film Indonesia
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              Kurasi koleksi film{" "}
              <span className="font-semibold text-[#9d3c72]">Komedi</span> &amp;{" "}
              <span className="font-semibold text-[#9d3c72]">Horor</span>{" "}
              terhubung langsung ke Route Handler{" "}
              <code className="rounded-md bg-[#faeef3] px-1.5 py-0.5 text-xs font-bold text-[#9d3c72]">
                /api/film
              </code>
              .
            </p>
          </div>

          {/* Kartu ringkasan statistik */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-2xl border border-pink-200/80 bg-gradient-to-b from-white to-[#faeef3] px-4 py-2.5 text-center shadow-xs">
              <div className="text-xl font-extrabold text-[#9d3c72]">
                {daftarFilm.length}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-stone-500">
                TOTAL FILM
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-b from-white to-amber-50/80 px-4 py-2.5 text-center shadow-xs">
              <div className="text-xl font-extrabold text-amber-800">
                {jumlahKomedi}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-amber-700/80">
                KOMEDI
              </div>
            </div>
            <div className="rounded-2xl border border-purple-200/80 bg-gradient-to-b from-white to-purple-50/80 px-4 py-2.5 text-center shadow-xs">
              <div className="text-xl font-extrabold text-purple-900">
                {jumlahHoror}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-purple-800/80">
                HOROR
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-white to-emerald-50/80 px-4 py-2.5 text-center shadow-xs">
              <div className="text-xl font-extrabold text-emerald-800">
                {jumlahTayang}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-emerald-700/80">
                TAYANG
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form input tambah film baru */}
      <form
        onSubmit={handleTambah}
        className="space-y-4 rounded-3xl border border-pink-200/90 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-pink-100 pb-3">
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-stone-900">
              Tambah Film Baru
            </h2>
            <p className="text-xs text-stone-500">
              Mengirim data JSON baru ke endpoint POST /api/film
            </p>
          </div>
          <span className="rounded-lg bg-[#faeef3] px-2.5 py-1 text-[11px] font-bold text-[#9d3c72]">
            POST /api/film
          </span>
        </div>

        <div className="grid gap-3.5 md:grid-cols-6">
          {/* Input judul film */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-stone-700">
              Judul Film
            </label>
            <input
              type="text"
              placeholder="Contoh: Agak Laen"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full rounded-xl border border-pink-200 bg-[#faeef3]/45 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9d3c72] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Pilihan genre Komedi atau Horor */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-stone-700">
              Genre
            </label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full rounded-xl border border-pink-200 bg-[#faeef3]/45 px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-[#9d3c72] focus:bg-white focus:outline-none"
            >
              <option value="Komedi">Komedi</option>
              <option value="Horor">Horor</option>
            </select>
          </div>

          {/* Input tahun rilis */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-stone-700">
              Tahun Rilis
            </label>
            <input
              type="number"
              placeholder="2024"
              value={tahun}
              onChange={(e) => setTahun(e.target.value)}
              className="w-full rounded-xl border border-pink-200 bg-[#faeef3]/45 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9d3c72] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Input durasi dalam menit */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-stone-700">
              Durasi (Menit)
            </label>
            <input
              type="number"
              placeholder="119"
              value={durasiMenit}
              onChange={(e) => setDurasiMenit(e.target.value)}
              className="w-full rounded-xl border border-pink-200 bg-[#faeef3]/45 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9d3c72] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Tombol submit form */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-[#9d3c72] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#822f5d] active:scale-[0.99]"
            >
              + Simpan
            </button>
          </div>
        </div>
      </form>

      {/* Toolbar pencarian judul & filter genre */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-pink-200/90 bg-white/90 p-4 shadow-xs">
        <div className="flex min-w-[240px] flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari judul film (mis. Pengabdi Setan, Warkop)..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-xl border border-pink-200 bg-[#faeef3]/40 px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9d3c72] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => muatFilm(cari, filterGenre)}
            className="cursor-pointer rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            Cari
          </button>
        </div>

        {/* Tombol filter genre */}
        <div className="flex flex-wrap items-center gap-1.5">
          {GENRE_FILTER.map((gnr) => {
            const aktif = filterGenre === gnr;
            return (
              <button
                key={gnr}
                type="button"
                onClick={() => {
                  setFilterGenre(gnr);
                  muatFilm(cari, gnr);
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  aktif
                    ? "bg-[#9d3c72] text-white shadow-xs"
                    : "border border-pink-200 bg-[#faeef3]/70 text-[#9d3c72] hover:bg-[#f6d3e3]"
                }`}
              >
                {gnr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pesan notifikasi error atau sukses */}
      {pesanError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800">
          {pesanError}
        </div>
      )}
      {pesanSukses && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          {pesanSukses}
        </div>
      )}

      {/* Area daftar kartu film / skeleton loading / empty state */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-44 animate-pulse rounded-3xl border border-pink-200 bg-white/70 p-5"
            />
          ))}
        </div>
      ) : daftarFilm.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-pink-300 bg-white/80 p-10 text-center">
          <p className="text-sm font-bold text-stone-800">
            Tidak ada film yang ditemukan
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Coba kata kunci pencarian lain atau pilih filter genre Semua.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => {
            const isKomedi = film.genre === "Komedi";
            return (
              <article
                key={film.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-pink-200/90 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-pink-300 hover:shadow-md"
              >
                <div>
                  {/* Garis aksen warna berdasarkan genre */}
                  <div
                    className={`h-1.5 w-full ${
                      isKomedi
                        ? "bg-gradient-to-r from-amber-400 to-pink-400"
                        : "bg-gradient-to-r from-purple-700 to-[#9d3c72]"
                    }`}
                  />

                  <div className="p-5 pb-3">
                    {/* Badge genre, tahun, dan status tayang */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                          isKomedi
                            ? "bg-amber-100 text-amber-900"
                            : "bg-purple-100 text-purple-900"
                        }`}
                      >
                        {film.genre} • {film.tahun}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          film.tayang
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {film.tayang ? "● Sedang Tayang" : "○ Arsip"}
                      </span>
                    </div>

                    {/* Judul film */}
                    <h3 className="mt-3 text-lg font-extrabold tracking-tight text-stone-900">
                      {film.judul}
                    </h3>

                    {/* Form edit durasi jika sedang aktif pada kartu ini */}
                    {editId === film.id ? (
                      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-[#faeef3] p-2.5">
                        <input
                          type="number"
                          value={durasiBaru}
                          onChange={(e) => setDurasiBaru(e.target.value)}
                          className="w-24 rounded-xl border border-pink-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-stone-900"
                        />
                        <span className="text-xs font-semibold text-stone-600">
                          menit
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSimpanDurasi(film.id)}
                          className="cursor-pointer rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditId(null)}
                          className="cursor-pointer rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <p className="mt-1.5 text-sm font-semibold text-stone-600">
                        Durasi:{" "}
                        <span className="font-bold text-stone-900">
                          {film.durasiMenit} menit
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Tombol aksi PATCH & DELETE */}
                <div className="flex flex-wrap gap-2 border-t border-pink-100 bg-[#faeef3]/35 px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleToggleTayang(film)}
                    className="cursor-pointer rounded-xl border border-pink-200 bg-white px-3 py-1.5 text-xs font-bold text-[#9d3c72] transition hover:bg-[#faeef3]"
                  >
                    {film.tayang ? "Tandai Arsip" : "Tandai Tayang"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(film.id);
                      setDurasiBaru(String(film.durasiMenit));
                    }}
                    className="cursor-pointer rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-900 transition hover:bg-sky-100"
                  >
                    Edit Durasi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleHapus(film.id, film.judul)}
                    className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-800 transition hover:bg-rose-100"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
