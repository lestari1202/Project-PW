const dataAwalFilm = [
  {
    id: 1,
    judul: "Agak Laen",
    genre: "Komedi",
    tahun: 2024,
    durasiMenit: 119,
    tayang: true,
  },
  {
    id: 2,
    judul: "Pengabdi Setan 2: Communion",
    genre: "Horor",
    tahun: 2022,
    durasiMenit: 119,
    tayang: true,
  },
  {
    id: 3,
    judul: "Warkop DKI Reborn: Jangkrik Boss! Part 1",
    genre: "Komedi",
    tahun: 2016,
    durasiMenit: 92,
    tayang: false,
  },
  {
    id: 4,
    judul: "KKN di Desa Penari",
    genre: "Horor",
    tahun: 2022,
    durasiMenit: 120,
    tayang: true,
  },
];

if (!globalThis.daftarFilmIndoStore) {
  globalThis.daftarFilmIndoStore = [...dataAwalFilm];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmIndoStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmIndoStore = daftarBaru;
}
