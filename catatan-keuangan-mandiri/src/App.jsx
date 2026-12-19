import { useState, useEffect } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("catatan-keuangan-mandiri-items");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Saldo Awal Praktikum",
            amount: 100000,
            type: "Pemasukan",
            category: "Lainnya",
          },
        ];
  });
  const [filterType, setFilterType] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "catatan-keuangan-mandiri-items",
      JSON.stringify(transactions),
    );
  }, [transactions]);

  const handleAddTransaction = (newItem) => {
    setTransactions([...transactions, newItem]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPemasukan = transactions
    .filter((item) => item.type === "Pemasukan")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalPengeluaran = transactions
    .filter((item) => item.type === "Pengeluaran")
    .reduce((acc, item) => acc + item.amount, 0);

  const sisaSaldo = totalPemasukan - totalPengeluaran;

  const filteredTransactions = transactions.filter((item) => {
    const cocokTipe = filterType === "Semua" || item.type === filterType;
    const cocokCari = item.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return cocokTipe && cocokCari;
  });

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>

      <section className="ringkasan-grid">
        <div className="kartu-ringkasan masuk">
          <span className="label">Total Pemasukan</span>
          <span className="nilai">
            Rp {totalPemasukan.toLocaleString("id-ID")}
          </span>
        </div>
        <div className="kartu-ringkasan keluar">
          <span className="label">Total Pengeluaran</span>
          <span className="nilai">
            Rp {totalPengeluaran.toLocaleString("id-ID")}
          </span>
        </div>
        <div className="kartu-ringkasan">
          <span className="label">Sisa Saldo</span>
          <span className="nilai">Rp {sisaSaldo.toLocaleString("id-ID")}</span>
        </div>
      </section>

      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <div className="baris">
          <input
            className="input"
            type="text"
            placeholder="Cari judul transaksi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {["Semua", "Pemasukan", "Pengeluaran"].map((tipe) => (
            <button
              key={tipe}
              type="button"
              className={`tombol tombol-filter ${filterType === tipe ? "aktif" : ""}`}
              onClick={() => setFilterType(tipe)}
            >
              {tipe}
            </button>
          ))}
        </div>

        <ul className="daftar-item">
          {filteredTransactions.length === 0 ? (
            <li className="kosong">Tidak ada transaksi yang sesuai.</li>
          ) : (
            filteredTransactions.map((item) => (
              <li key={item.id} className="item-data">
                <span>
                  {item.title} ({item.category})
                </span>
                <div className="baris">
                  <span className={`badge badge-${item.type}`}>
                    {item.type}: Rp {item.amount.toLocaleString("id-ID")}
                  </span>
                  <button
                    type="button"
                    className="tombol tombol-hapus"
                    onClick={() => handleDeleteTransaction(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}

export default App;
