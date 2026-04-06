import { useState } from "react";

export default function Transactions({ transactions, setTransactions, role }) {
  const [search, setSearch] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("expense");

  // Filter
  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // Add Transaction (Admin only)
  const addTransaction = () => {
    if (!amount || !category) return;

    const newTransaction = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: Number(amount),
      category,
      type,
    };

    setTransactions([newTransaction, ...transactions]);

    setAmount("");
    setCategory("");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>📋 Transactions</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "100%",
          marginBottom: "10px",
        }}
      />

      {/* Admin Add Form */}
      {role === "admin" && (
        <div style={{ marginBottom: "15px" }}>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ marginRight: "5px", padding: "6px" }}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ marginRight: "5px", padding: "6px" }}
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{ marginRight: "5px", padding: "6px" }}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={addTransaction}>Add</button>
        </div>
      )}

      {/* List */}
      {filtered.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        filtered.map((t) => (
          <div
            key={t.id}
            style={{
              background: "#fff",
              padding: "10px",
              marginBottom: "8px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>
              <strong>{t.category}</strong> <br />
              <small>{t.date}</small>
            </div>

            <div
              style={{
                color: t.type === "income" ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </div>
          </div>
        ))
      )}
    </div>
  );
}