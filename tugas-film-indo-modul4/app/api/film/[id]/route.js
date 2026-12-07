import { NextResponse } from "next/server";
import { getSemuaFilm, setSemuaFilm } from "@/lib/filmStore";

const GENRE_VALID = ["Komedi", "Horor"];

// GET /api/film/:id
export async function GET(request, { params }) {
  const { id } = await params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid.` },
      { status: 400 },
    );
  }

  const film = getSemuaFilm().find((item) => item.id === filmId);
  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid.` },
      { status: 400 },
    );
  }

  const film = getSemuaFilm().find((item) => item.id === filmId);
  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  }

  try {
    const body = await request.json();

    if (typeof body.tayang === "boolean") {
      film.tayang = body.tayang;
    }

    if (typeof body.judul === "string" && body.judul.trim() !== "") {
      film.judul = body.judul.trim();
    }

    if (
      typeof body.genre === "string" &&
      GENRE_VALID.includes(body.genre.trim())
    ) {
      film.genre = body.genre.trim();
    }

    if (
      typeof body.tahun === "number" &&
      Number.isInteger(body.tahun) &&
      body.tahun >= 1950
    ) {
      film.tahun = body.tahun;
    }

    if (
      typeof body.durasiMenit === "number" &&
      Number.isInteger(body.durasiMenit) &&
      body.durasiMenit > 0
    ) {
      film.durasiMenit = body.durasiMenit;
    }

    return NextResponse.json(
      { pesan: "Data film berhasil diperbarui.", data: film },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada body request tidak valid." },
      { status: 400 },
    );
  }
}

// DELETE /api/film/:id
export async function DELETE(request, { params }) {
  const { id } = await params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid.` },
      { status: 400 },
    );
  }

  const daftarFilm = getSemuaFilm();
  const ada = daftarFilm.some((item) => item.id === filmId);

  if (!ada) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  }

  setSemuaFilm(daftarFilm.filter((item) => item.id !== filmId));

  return NextResponse.json(
    { pesan: `Film dengan ID ${id} berhasil dihapus.` },
    { status: 200 },
  );
}
