export default function Summary({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const cardStyle = {
    flex: 1,
    padding: "15px",
    borderRadius: "10px",
    background: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    textAlign: "center"
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px"
      }}
    >
      <div style={cardStyle}>
        <h4>💰 Balance</h4>
        <p>₹{income - expense}</p>
      </div>

      <div style={cardStyle}>
        <h4>📈 Income</h4>
        <p style={{ color: "green" }}>₹{income}</p>
      </div>

      <div style={cardStyle}>
        <h4>📉 Expenses</h4>
        <p style={{ color: "red" }}>₹{expense}</p>
      </div>
    </div>
  );
}