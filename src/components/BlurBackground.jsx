
import React, { useState, useEffect } from "react";
// import "./BlurBackground.css";

const BlurBackground = ({ children }) => {
  const backgrounds = [ 
    "/img/img_1.png", 
    "/img/img_3.png",
    "/img/img_4.png",
    "/img/img_5.png",
    "/img/img_6.png",
    "/img/img_7.png",
    "/img/img_8.png", 
  ];

  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [backgrounds.length]);

  return (
    <div className="blur-container">

      <div className="blur-background">
        <img
          key={currentBg}
          src={backgrounds[currentBg]}
          alt="Background"
        />
      </div>

      <div className="blur-overlay"></div>

      <div className="blur-content">
        {children}
      </div>

    </div>
  );
};

export default BlurBackground;
