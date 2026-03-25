export default function StatCard({ label, value, dark }) {
  const card = {
    background: dark ? "#111" : "#fff",
    border: `1px solid ${dark ? "#431407" : "#e2e8f0"}`,
    borderRadius: "12px",
    padding: "20px",
    flex: 1,
  };

  return (
    <div style={card}>
      <p style={{ color: dark ? "#fb923c" : "#0d9488", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>
        {label}
      </p>
      <p style={{ color: dark ? "#fff" : "#0f172a", fontSize: "22px", fontWeight: "700", margin: 0 }}>
        {value}
      </p>
    </div>
  );
}