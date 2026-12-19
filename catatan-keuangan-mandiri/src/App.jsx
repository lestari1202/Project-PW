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

  useEffect(() => {
    localStorage.setItem(
      "catatan-keuangan-mandiri-items",
      JSON.stringify(transactions),
    );
  }, [transactions]);

  const handleAddTransaction = (newItem) => {
    setTransactions([...transactions, newItem]);
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>
      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <ul className="daftar-item">
          {transactions.map((item) => (
            <li key={item.id} className="item-data">
              <span>
                {item.title} ({item.category})
              </span>
              <span className={`badge badge-${item.type}`}>
                {item.type}: Rp {item.amount.toLocaleString("id-ID")}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
