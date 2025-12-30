"use client";

export default function Neon2026() {
  return (
    <div
      style={{
        position: "fixed",
        top: "40px",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "6rem",
        fontWeight: 700,
        color: "gold",
        textShadow: `
          0 0 15px gold,
          0 0 30px #ffdf33,
          0 0 60px #e6c300
        `,
        animation: "neonPulse 3s ease-in-out infinite",
        zIndex: 5,
      }}
    >
      2026
    </div>
  );
}
