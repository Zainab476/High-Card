export default function PlayingCard({ card, label = "" }) {
  if (!card) return null;

  const suitColor = card.suit === "Hearts" || card.suit === "Diamonds" ? "red" : "black";

  const suitSymbol = {
    Hearts: "♥",
    Diamonds: "♦",
    Clubs: "♣",
    Spades: "♠",
  }[card.suit];

  return (
    <div
      className="playing-card"
      style={{
        width: "160px",
        height: "220px",
        border: "2px solid #333",
        borderRadius: "12px",
        padding: "12px",
        backgroundColor: "white",
        color: suitColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
        fontSize: "1.7rem",
        fontWeight: "bold",
        position: "relative",
      }}
    >
      <div style={{ fontSize: "1.9rem" }}>{card.name}</div>

      <div
        style={{
          fontSize: "4.8rem",
          textAlign: "center",
          lineHeight: "1",
        }}
      >
        {suitSymbol}
      </div>

      <div style={{ textAlign: "right", fontSize: "1.9rem" }}>{card.name}</div>

      {label && (
        <div
          style={{
            position: "absolute",
            bottom: "-28px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "1rem",
            color: "#444",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}