export default function Insights({ transactions }) {
  const highest = transactions
    .filter(t => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  return (
    <div
      style={{
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <h3>💡 Insights</h3>
      <p>
        Highest Expense:{" "}
        <strong>{highest ? highest.category : "N/A"}</strong>
      </p>
    </div>
  );
}