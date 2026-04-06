import React, { useState } from "react";
import { transactions as data } from "./data";
import Summary from "./components/Summary";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

export default function App() {
  const [transactions, setTransactions] = useState(data);
  const [role, setRole] = useState("viewer");

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f6fa",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h1>💰 Finance Dashboard</h1>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Role Info */}
        <p style={{ color: "gray", marginBottom: "15px" }}>
          {role === "admin"
            ? "Admin Mode: You can add transactions"
            : "Viewer Mode: Read-only access"}
        </p>

        {/* Components */}
        <Summary transactions={transactions} />
        <Insights transactions={transactions} />
        <Transactions
          transactions={transactions}
          setTransactions={setTransactions}
          role={role}
        />
      </div>
    </div>
  );
}