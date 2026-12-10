
import { useState, useCallback } from "react";

const soundFiles = {
  flip: "/sounds/flip.mp3",
  match: "/sounds/match.mp3",
  wrong: "/sounds/wrong.mp3",
  win: "/sounds/win.mp3",
};

export const useGameSounds = () => {
  const [soundOn, setSoundOn] = useState(true);

  const playSound = useCallback((type) => {
    if (!soundOn) return;

    const src = soundFiles[type];
    if (!src) return;

    const audio = new Audio(src);
    audio.volume = 0.6;
    audio.play().catch(error =>
      console.warn("Sound playback failed:", error)
    );
  }, [soundOn]);

  const toggleSound = () => {
    setSoundOn(prev => !prev);
  };

  return { playSound, soundOn, toggleSound };
};