"use client";
import { useState } from "react";
import { wishes } from "../data/wishes";

export default function FortuneCards() {
  const [flip, setFlip] = useState(false);
  const [wish, setWish] = useState("");

  const reveal = () => {
    const snd = new Audio("/sounds/card_flip.mp3");
    snd.play();

    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];

    setFlip(true);
    setWish(randomWish);

    setTimeout(() => setFlip(false), 6000);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "140px",
        right: "30px",
        zIndex: 10,
      }}
    >
      <button onClick={reveal} className="glow-btn">
        Reveal Wish
      </button>

      {flip && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "rgba(0,0,0,0.7)",
            border: "2px solid gold",
            borderRadius: "10px",
            width: "260px",
            textAlign: "center",
            fontSize: "1.3rem",
            animation: "fadeIn 1s ease",
          }}
        >
          {wish}
        </div>
      )}
    </div>
  );
}
