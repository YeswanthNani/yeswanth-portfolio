export default function SectionTitle({ title, sub, dark }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 64 }}>
      <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, color: "#06B6D4", fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>{sub}</div>
      <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: dark ? "#f1f5f9" : "#0f172a", margin: 0, lineHeight: 1.1 }}>
        {title}<span style={{ color: "#1A56DB" }}>.</span>
      </h2>
    </div>
  );
}