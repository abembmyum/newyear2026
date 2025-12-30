"use client";
import { useState, useEffect } from "react";

export default function Intro() {
  const [show, setShow] = useState(true);

  const handleEnter = () => {
    const snd = new Audio("/sounds/intro_swoosh.mp3");
    snd.play();
    setTimeout(() => setShow(false), 800);
  };

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        zIndex: 9999,
        textAlign: "center",
      }}
      className="fade-in"
    >
      <h1
        style={{
          fontSize: "4rem",
          fontWeight: "700",
          marginBottom: "40px",
        }}
        className="text-gold gold-glow"
      >
        HAPPY NEW YEAR 2026
      </h1>

      <button onClick={handleEnter} className="glow-btn">
        TAP TO ENTER
      </button>
    </div>
  );
}
