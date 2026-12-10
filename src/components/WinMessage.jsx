
import React from "react";
import { Confetti } from "./Confetti";
import  "./WinMessage.css";

export const WinMessage = ({ moves, changeGameLevel,levelChallenge,challengeMoves,addCoinScore,coinEarn }) => {



    React.useEffect(() => {
    addCoinScore();
  }, []);



  return (
    <>
      <Confetti />

      <div className="win-overlay">
        <div className="win-message">

          <div className="win-trophy">🏆</div>

          <h2>Congratulations! </h2>

          <p className="win-subtitle">
            Amazing!, Level <b>{levelChallenge} </b> and Moves {challengeMoves} completed. 
          </p>

          <div className="win-score">
            <span className="score-label">
              TOTAL MOVES
            </span>
            <strong>{moves}</strong>
          </div>
         <p> You earned 5🪙 coins!</p>
          <p className="win-description">
            You're a Memory Master! 🧠
          </p>

          <button
            className="play-again-btn"
            onClick={changeGameLevel}
          >
            ↻ Goto Next Level
          </button>

        </div>
      </div>
    </>
  );
};
