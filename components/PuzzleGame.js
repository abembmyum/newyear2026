"use client";
import { useState, useEffect } from "react";
import { wishes } from "../data/wishes";

export default function PuzzleGame() {
  const [tiles, setTiles] = useState([]);
  const [solved, setSolved] = useState(false);
  const [wish, setWish] = useState("");

  useEffect(() => {
    reset();
  }, []);

  function reset() {
    const arr = [...Array(9).keys()];
    setTiles(shuffle(arr));
    setSolved(false);
  }

  function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
  }

  function clickTile(i) {
    const snd = new Audio("/sounds/puzzle_slide.mp3");
    snd.play();

    const t = [...tiles];
    const empty = t.indexOf(8);

    const validMoves = [
      empty - 1,
      empty + 1,
      empty - 3,
      empty + 3,
    ];

    if (validMoves.includes(i)) {
      [t[i], t[empty]] = [t[empty], t[i]];
    }

    setTiles(t);

    if (t.every((v, i) => v === i)) {
      setSolved(true);
      const revealSnd = new Audio("/sounds/swoosh.mp3");
      revealSnd.play();
      setWish(wishes[Math.floor(Math.random() * wishes.length)]);
    }
  }

  return (
    <div style={{ position: "fixed", bottom: "140px", left: "30px" }}>
      <button className="glow-btn" onClick={reset}>
        Puzzle
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gap: "5px",
          marginTop: "15px",
        }}
      >
        {tiles.map((n, i) => (
          <div
            key={i}
            onClick={() => clickTile(i)}
            style={{
              width: "60px",
              height: "60px",
              background: n === 8 ? "transparent" : "gold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: n === 8 ? "transparent" : "black",
              fontWeight: 700,
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {n !== 8 && n + 1}
          </div>
        ))}
      </div>

      {solved && (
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
