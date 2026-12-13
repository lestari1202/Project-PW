// app/kontak/page.js

export const metadata = {
  title: "Kontak & Jam Layanan | Perpustakaan",
  description: "Informasi jam operasional dan kontak pustakawan",
};

export default function KontakPage() {
  const daftarPustakawan = [
    {
      nama: "Rina Kusuma, S.I.Pust.",
      jabatan: "Kepala Layanan Sirkulasi",
      email: "rina.kusuma@perpustakaan.ac.id",
      telepon: "0812-3456-7890",
    },
    {
      nama: "Budi Santoso, M.Hum.",
      jabatan: "Pustakawan Referensi & Digital",
      email: "budi.santoso@perpustakaan.ac.id",
      telepon: "0813-9876-5432",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Kontak & Jam Layanan
      </h1>

      {/* Bagian Jam Layanan */}
      <section className="mb-8 bg-blue-50 p-6 rounded-lg border border-blue-100">
        <h2 className="text-xl font-semibold mb-4 text-blue-900">
          Jam Layanan Perpustakaan
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex justify-between border-b pb-2">
            <span className="font-medium">Senin - Kamis</span>
            <span>08.00 - 16.00 WIB</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span className="font-medium">Jumat</span>
            <span>08.00 - 16.30 WIB (Istirahat: 11.30 - 13.00)</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span className="font-medium">Sabtu</span>
            <span>09.00 - 14.00 WIB</span>
          </li>
          <li className="flex justify-between text-red-600 font-medium">
            <span>Minggu & Hari Libur Nasional</span>
            <span>Tutup</span>
          </li>
        </ul>
      </section>

      {/* Bagian Kontak Pustakawan */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Kontak Pustakawan
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {daftarPustakawan.map((staf, index) => (
            <div
              key={index}
              className="p-5 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <h3 className="font-bold text-lg text-gray-900">{staf.nama}</h3>
              <p className="text-sm text-blue-600 mb-3">{staf.jabatan}</p>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <span className="font-medium">Email:</span> {staf.email}
                </p>
                <p>
                  <span className="font-medium">WhatsApp/Telp:</span>{" "}
                  {staf.telepon}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
