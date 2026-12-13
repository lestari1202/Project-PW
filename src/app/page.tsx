import { createBook, deleteBook, getBooks, updateBook } from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const books = await getBooks(q);

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Katalog Buku Praktikum (Next.js + Prisma + Supabase)
      </h1>

      <form method="GET" className="flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q || ""}
          placeholder="Cari judul atau penulis buku..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white px-4 py-2 rounded text-sm"
        >
          Cari
        </button>
      </form>

      <form action={createBook} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Buku Baru</h2>
        <input
          name="title"
          placeholder="Judul buku..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <input
          name="author"
          placeholder="Nama penulis..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="available" defaultChecked />
          Tersedia dipinjam
        </label>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Buku
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Buku ({books.length})
        </h2>

        {books.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada data buku yang cocok.</p>
        ) : (
          books.map((book) => (
            <div key={book.id} className="border p-4 rounded space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">
                  {book.available ? "Status: Tersedia" : "Status: Dipinjam"}
                </span>
                <span className="text-gray-400">#{book.id}</span>
              </div>

              <form action={updateBook} className="space-y-2">
                <input type="hidden" name="id" value={book.id} />
                <input
                  name="title"
                  defaultValue={book.title}
                  className="w-full font-semibold border-b pb-1 text-sm"
                />
                <input
                  name="author"
                  defaultValue={book.author}
                  className="w-full text-sm border p-2 rounded"
                />
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    name="available"
                    defaultChecked={book.available}
                  />
                  Tersedia dipinjam
                </label>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              <form action={deleteBook}>
                <input type="hidden" name="id" value={book.id} />
                <button
                  type="submit"
                  className="text-red-600 text-xs underline"
                >
                  Hapus Buku
                </button>
              </form>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
