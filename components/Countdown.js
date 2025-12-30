"use client";
import { useEffect, useState } from "react";

export default function Countdown() {
  const target = new Date("2026-01-01T00:00:00").getTime();
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setTime("✨ HAPPY NEW YEAR 2026 ✨");
        return;
      }

      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      setTime(`${d}d ${h}h ${m}m ${s}s`);
    }

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "2rem",
        color: "gold",
        textShadow: "0 0 15px gold",
        zIndex: 5,
      }}
    >
      {time}
    </div>
  );
}
