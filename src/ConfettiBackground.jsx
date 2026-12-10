
import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";

const ConfettiBackground = () => {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const resize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="confetti-bg">
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={120}
        gravity={0.12}
        wind={0.01}
        recycle={true}
        run={true}
        tweenDuration={10000}
      />
    </div>
  );
};

export default ConfettiBackground;
