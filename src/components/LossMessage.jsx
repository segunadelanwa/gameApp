
import React from "react";
import { Confetti } from "./Confetti";
import  "./WinMessage.css";

export const LossMessage = ({ moves, resetGame,deductCoinScore }) => {

      React.useEffect(() => {
      deductCoinScore();
    }, []);


  return (
    <>
       

      <div className="win-overlay">
        <div className="win-message">

          <div className="win-trophy"></div>

          <h2>Ooop!</h2>

          <p className="win-subtitle">
           Awooo!! You've lost the game!
          </p>

          <div className="win-score">
                    🧠
                    <span className="score-label">
                    
                    YOUR TOTAL MOVES
                    </span>
                    <strong>{moves}</strong>
                
            <p> You have loss 5🪙 coins! on this level</p>
                <p className="win-description">
                    You can keep trying to master your moves 
                </p>
          </div>
          
          <button  className="play-again-btn"  onClick={resetGame}  >
            ↻ Play Again
          </button><br/>
          <button  className="getCoin-btn"  onClick={resetGame}  >
            Get More Coin
          </button>

        </div>
      </div>
    </>
  );
};
