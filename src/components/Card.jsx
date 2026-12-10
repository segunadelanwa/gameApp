
export const CardBody = ({ card, cardClick, onClick  }) => {

  const handleClick = () => {
    // Prevent clicking an already flipped or matched card
    if (card.isFlipped || card.isMatched) return;

    playSound("flip");
    cardClick(card);
  };

  return (
     <div
       className={`card memory-card ${card.isFlipped ? "flipped" : ""} ${card.isMatched ? "matched" : ""}`}
        onClick={() => {
        onClick();
        cardClick(card);
      }}
     >
      <span className="card-front">
        ?
      </span>

      <span className="card-back">
        <img src={card.value} alt="Fruit" />
      </span>
    </div>
  );
};





// export const CardBody = ({ card, cardClick,playSound  }) => {
//     if (card.isFlipped || card.isMatched) return;

//     playSound("flip");
//     cardClick(card);
//     };

//   return (
//     <div
//       className={`card memory-card ${card.isFlipped ? "flipped" : ""} ${card.isMatched ? "matched" : ""}`}
//       onClick={() => cardClick(card)}
//     >
//       <span className="card-front">
//         ?
//       </span>

//       <span className="card-back">
//         <img src={card.value} alt="Fruit" />
//       </span>
//     </div>
//   );
// };

 
 