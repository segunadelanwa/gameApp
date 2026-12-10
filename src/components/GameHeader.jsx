
import React, { useState, useEffect } from "react";
// import "./GameHeader.css";

  const backgrounds = [ 
    "/img/img_1.png", 
    "/img/img_2.png", 
    "/img/img_3.png",
    "/img/img_4.png",
    "/img/img_5.png",
    "/img/img_6.png",
    "/img/img_7.png",
    "/img/img_8.png", 
  ];

export const GameHeader =({score, moves,challengeMoves,levelChallenge,coinEarn,diamond}) => {
   const [currentBg, setCurrentBg] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [backgrounds.length]);



  const cards = Array(16).fill("?");

  return (
    <div  >

      <div className="game-header">
        <div className="game-title">
          <small> <img
          key={currentBg}
          src={backgrounds[currentBg]}
          className="HeaderIcon"
        /></small> Fruit Match 
        </div>

        <div className="game-stats">
          <div className="stat-item">
            <span className="stat-label">Matched:</span>{" "}
            <span className="stat-value">{score}</span>
          </div>

          <div className="stat-item">
            <span className="stat-label">Moves:</span>{" "}
            <span className="stat-value">{moves} </span>
          </div>

          <div className="stat-item">
            <span className="stat-label">Coins:</span>{" "}
            <span className="stat-value">{coinEarn}  <img src="/img/coin.png" className="coinIcon" /></span>
          </div>

          <div className="stat-item">
           <span className="stat-label">Diamonds:</span>{" "}
            <span className="stat-value">{diamond}  <img src="/img/diamond.png" className="coinIcon" /></span>
          </div>
          
        </div>
        <div className="reset-btn"> Level:{levelChallenge} | Moves: {challengeMoves} </div>
      </div>

       <div className="game-stats">
      
          <div className="reset-btn"  >
          🎮 Menu
          </div>

          <div className="reset-btn"  >
          Login
          </div>
      </div>


        {/* <button className="sound-btn" onClick={toggleSound}>
          {soundOn ? "🔊 Sound ON" : "🔇 Sound OFF"}
        </button> */}
    </div>
  );


};

 
