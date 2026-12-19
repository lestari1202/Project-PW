import { useState } from "react";

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Pengeluaran");
  const [category, setCategory] = useState("Kuliah");

  const numericAmount = Number(amount);
  const tidakValid =
    title.trim() === "" ||
    !amount ||
    Number.isNaN(numericAmount) ||
    numericAmount <= 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
    });
    setTitle("");
    setAmount("");
    setType("Pengeluaran");
    setCategory("Kuliah");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Judul transaksi..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input"
          type="number"
          min="1"
          placeholder="Nominal (Rp)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Pengeluaran">Pengeluaran</option>
          <option value="Pemasukan">Pemasukan</option>
        </select>
        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Kuliah">Kuliah</option>
          <option value="Makan">Makan</option>
          <option value="Transport">Transport</option>
          <option value="Lainnya">Lainnya</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
    </form>
  );
}

export default TransactionForm;
