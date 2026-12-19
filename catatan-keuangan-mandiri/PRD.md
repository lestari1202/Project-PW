# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk

Membangun aplikasi pencatatan keuangan pribadi berbasis React untuk mencatat transaksi pemasukan dan pengeluaran, menyaring data berdasarkan jenis/kategori/kata kunci, melihat ringkasan saldo, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (Bertahap via Pull Request)

### Iterasi 1 (PR 1): Form & Daftar Transaksi + localStorage

- Input judul transaksi (`title`), nominal (`amount` > 0), tipe (`"Pemasukan"` atau `"Pengeluaran"`), dan kategori (`"Kuliah"`, `"Makan"`, `"Transport"`, `"Lainnya"`).
- Tombol submit nonaktif (`disabled`) jika judul kosong atau nominal `<= 0`.
- Menampilkan daftar transaksi dan menyimpan otomatis ke `localStorage`.

### Iterasi 2 (PR 2): Ringkasan Saldo, Filter & Pencarian

- Menampilkan total pemasukan, total pengeluaran, dan sisa saldo.
- Filter berdasarkan tipe (`"Semua"`, `"Pemasukan"`, `"Pengeluaran"`) serta pencarian judul secara case-insensitive.

<<<<<<< HEAD
### Iterasi 3 (PR 3): Fitur Hapus Transaksi & Penyempurnaan Tampilan
=======
### Iterasi 3 (PR 3): Hapus Transaksi Immutable & Penyempurnaan UI
>>>>>>> 11777c9541272b9e3df78fc11057cf5523ca5714

- Tombol hapus pada setiap item transaksi dengan pembaruan state immutable.
- Pesan kosong jika tidak ada transaksi yang sesuai filter/pencarian.

## 3. Kontrak Struktur Data

State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci berikut:

```json
{
  "id": 1734230000000,
  "title": "Beli buku catatan praktikum",
  "amount": 25000,
  "type": "Pengeluaran",
  "category": "Kuliah"
}
```
