
import React from "react"; 

export const Confetti = () => {
  const colors = [
    "#ff4757",
    "#ffa502",
    "#2ed573",
    "#1e90ff",
    "#a55eea",
    "#ff6b81",
    "#f9ca24",
    "#ffffff"
  ];

  return (
    <div className="confetti-container">
      {Array.from({ length: 80 }).map((_, index) => {
        const style = {
          left: `${Math.random() * 100}%`,
          backgroundColor: colors[
            Math.floor(Math.random() * colors.length)
          ],
          animationDuration: `${3 + Math.random() * 4}s`,
          animationDelay: `${Math.random() * 3}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
          width: `${6 + Math.random() * 7}px`,
          height: `${8 + Math.random() * 10}px`
        };

        return (
          <span
            key={index}
            className="confetti-piece"
            style={style}
          />
        );
      })}
    </div>
  );
};
