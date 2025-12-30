"use client";
import { useEffect } from "react";

export default function SoundEngine() {
  useEffect(() => {
    const sounds = [
      "boom1.mp3", "boom2.mp3",
      "intro_swoosh.mp3",
      "card_flip.mp3",
      "puzzle_slide.mp3",
      "ambient_loop.mp3"
    ];

    sounds.forEach(s => {
      const audio = new Audio("/sounds/" + s);
      audio.preload = "auto";
    });
  }, []);

  return null;
}
