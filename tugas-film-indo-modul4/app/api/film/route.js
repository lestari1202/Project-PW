import { NextResponse } from "next/server";
import { getSemuaFilm } from "@/lib/filmStore";

const GENRE_VALID = ["Komedi", "Horor"];

// GET /api/film?cari=...&genre=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get("cari") || "").trim().toLowerCase();
  const genre = (searchParams.get("genre") || "").trim();

  let hasil = getSemuaFilm();

  if (cari) {
    hasil = hasil.filter((film) => film.judul.toLowerCase().includes(cari));
  }

  if (genre && genre !== "Semua") {
    hasil = hasil.filter(
      (film) => film.genre.toLowerCase() === genre.toLowerCase(),
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 },
  );
}

// POST /api/film
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = (body.judul || "").trim();
    const genre = (body.genre || "").trim();
    const tahun = Number(body.tahun);
    const durasiMenit = Number(body.durasiMenit);

    if (
      !judul ||
      !GENRE_VALID.includes(genre) ||
      !Number.isInteger(tahun) ||
      tahun < 1950 ||
      !Number.isInteger(durasiMenit) ||
      durasiMenit <= 0
    ) {
      return NextResponse.json(
        {
          pesan:
            "Judul wajib diisi, genre harus Komedi atau Horor, tahun >= 1950, dan durasi > 0 menit.",
        },
        { status: 400 },
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru =
      daftarFilm.length > 0
        ? Math.max(...daftarFilm.map((item) => item.id)) + 1
        : 1;

    const filmBaru = {
      id: idBaru,
      judul,
      genre,
      tahun,
      durasiMenit,
      tayang: true,
    };

    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: "Film berhasil ditambahkan ke katalog.", data: filmBaru },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada body request tidak valid." },
      { status: 400 },
    );
  }
}
