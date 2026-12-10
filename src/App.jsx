 import {React,useState, useEffect} from "react";
 import { GameHeader }  from "./components/GameHeader";
 import { WinMessage }  from "./components/WinMessage";
 import { LossMessage } from "./components/LossMessage"; 
 import AlertMessage    from "./components/alertComponent/AlertMessage";
 import { CardBody }    from "./components/Card";
 import ConfettiBackground from "./ConfettiBackground";
 import {useGameLogic}  from "./hooks/useGameLogic";
 import BlurBackground from "./components/BlurBackground";


// const songs = [
//   { title: "Papa", artist: "EchoBR", file: "papa.mp3" },
//   { title: "Romeo & Juliet", artist: "EchoBR", file: "romeo_&_juliet.mp3" },
//   { title: "Shine", artist: "EchoBR", file: "shine.mp3" },
//   { title: "Something Better", artist: "EchoBR", file: "something_better.mp3" },
//   { title: "Start All Over", artist: "EchoBR", file: "start_all_over.mp3" },
//   { title: "Wait For Me", artist: "EchoBR", file: "wait_for_me.mp3" },
// ];


 const cardValues = [
  "/img/img_1.png",
  "/img/img_2.png",
  "/img/img_3.png",
  "/img/img_4.png",
  "/img/img_5.png",
  "/img/img_6.png",
  "/img/img_7.png",
  "/img/img_8.png",
  "/img/img_1.png",
  "/img/img_2.png",
  "/img/img_3.png",
  "/img/img_4.png",
  "/img/img_5.png",
  "/img/img_6.png",
  "/img/img_7.png",
  "/img/img_8.png",
];

function App() {  
 const { cards,score,moves,isGameComplete,initializeGame,handleCardClick,challengeMoves,levelChallenge,coinEarn,diamond, addCoinScore,deductCoinScore,
  matcheddCards,changeGameLevel, openAlert, AlertHandler, AlertClose} = useGameLogic(cardValues);
 


   
 


 

 if (openAlert){
    return (
      <div>
        <AlertMessage  AlertHandler={AlertClose}  changeGameLevel={initializeGame}/>
      </div>

    )

 }else{
   
  return (
     
        <BlurBackground>
          <ConfettiBackground/>
    <div className="app-container">
   
      <div className="memory-game"> 
         
      <GameHeader   
        score={score}  
        moves={moves} 
        coinEarn={coinEarn}
        diamond={diamond}
        resetGame={initializeGame} 
        challengeMoves={challengeMoves} 
        levelChallenge={levelChallenge}
      />
      
 
         {      //Moves is Greater than challenge
          
                moves >= challengeMoves && matcheddCards.length < cardValues.length? 
                      <LossMessage      moves={moves}   resetGame={initializeGame} deductCoinScore={deductCoinScore}  /> 
               : moves <= challengeMoves && matcheddCards.length === cardValues.length?
                      <WinMessage 
                      moves={moves}  
                      coinEarn={coinEarn}  
                      challengeMoves={challengeMoves}  
                       changeGameLevel={changeGameLevel} 
                       levelChallenge={levelChallenge}
                       addCoinScore={addCoinScore}
                       /> 
               :
               ""
          }

          <div className="card-grid">
            {cards.map((cardItem) => (
              <CardBody  
              card={cardItem} 
               key={cardItem.id}  
               cardClick={handleCardClick}  
               onClick={AlertHandler}
               />
            ))}
          </div>

       
      </div>
    </div>
     </BlurBackground>
  )
 }


}

export default App


