
import React from "react";
import { Confetti } from "../Confetti";
import  "../WinMessage.css";

  const AlertMessage = ({AlertHandler,changeGameLevel  }) => {

  return (
    <>
      
      <div className="win-overlay">
        <div className="win-message">

          <div className="win-trophy" style={{height: '20px'}}> 🪙</div>

          <h2>No More Coin To Play!</h2>
 
          <p className="win-subtitle">
            Amazing!, Level    and Moves  completed. 
          </p>

   
          <p className="win-description">
            You're a Memory Master! 🧠
          </p>

          <div className="game-stats">  
            <button  className="play-again-btn"   onClick={AlertHandler}  >
            Buy Coin
            </button>
            <button  className="play-again-btn" onClick={changeGameLevel} >
            ↻Reload
            </button>
          </div>

        </div>
      </div>
    </>
  );
};


export default AlertMessage;