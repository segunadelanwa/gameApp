 import {React,useState, useEffect} from "react";

export  const useGameLogic = (cardValues) => {  
const [cards, setCards] = useState([]);
const [flippedCards, setFlippedCards] = useState([]);
const [matcheddCards, setMatcheddCards] = useState([]);
const [score, setScore] = useState(0);
const [moves, setMoves] = useState(0);
const [isLocked, setIsLocked] = useState(false);
const [isGameWon, setIsGameWon] = useState(false);
const [coinWallet, setCoinWallet] = useState(0);
const [challengeMoves, setChallengeMoves] = useState(44);
const [levelChallenge, setLevelChallenge] = useState(1);
const [coinEarn, setCoinEarn] = useState(20);
const [diamond, setDiamond] = useState(0);
const [gameWon, setGameWon] = useState(true);
const [openAlert, setOpenAlert] = useState(false);

 

const changeGameLevel = () => {
 // 8 12 16 20 24 28 32 36 40 44

  if      (challengeMoves == 44){
    setChallengeMoves(40)
    setLevelChallenge(2);
  } else if (challengeMoves == 40){
    setChallengeMoves(36)
    setLevelChallenge(3);
  } else if (challengeMoves == 36){
    setChallengeMoves(32)
    setLevelChallenge(4);
  }else if (challengeMoves == 32){
    setChallengeMoves(28)
    setLevelChallenge(5);
  }else if (challengeMoves == 28){
    setChallengeMoves(24)
    setLevelChallenge(6);
  }else if (challengeMoves == 24){
    setChallengeMoves(20)
    setLevelChallenge(7);
  } else if(challengeMoves == 20){
    setChallengeMoves(16)
    setLevelChallenge(8);
  } else if(challengeMoves == 16){
    setChallengeMoves(12)
    setLevelChallenge(9);
  } else if(challengeMoves == 12){
    setChallengeMoves(8)
    setLevelChallenge(10);
  }else{
    setChallengeMoves(44)
    setLevelChallenge(1);
  }

  localStorage.setItem('sessionMoves', challengeMoves);
  initializeGame();

}
  // signIn : () => {
  //   setShow(true);
  //    const authlog = localStorage.getItem('authLogin');
  //     setUserToken(authlog);
  //     //window.location.reload();
      
  //     setShow(false); 
  //      // alert('WELCOME! Account Logged In Successfully');
     
  // }, 

 
  
  // signOut: () => {


  //   setShow(true);
  //   localStorage.removeItem('loginSession');
  //   localStorage.removeItem('authLogin');
  //   localStorage.removeItem('authUser');
 
  //   setUserToken('');
  
  //   setShow(false);
 
        
  

  // },
  

  const AlertHandler = () => {
    if (coinEarn < 5) {
      setOpenAlert(true);
    } 
  };

  const AlertClose = () => {
    setOpenAlert(false);
  };

  const addCoinScore = () => {
   setCoinEarn(prev => prev + 5);
  };
  const deductCoinScore = () => {
   setCoinEarn(coinEarn - 5);
  };


 

 
const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

const initializeGame = () => {
  //SHUFFLE THE CARDS
 const shuffled = shuffleArray(cardValues);
      const  finalCards =  shuffled.map((value, index) => ({
            id: index,
            value,
            isFlipped: false,
            isMatched:false,
        }));

      setCards(finalCards);
      setIsLocked(false);
      setScore(0);
      setMoves(0); 
      setMatcheddCards([])
      setFlippedCards([])
};  

useEffect(() => {
   initializeGame();
    
     
  
  // sessionMoves = localStorage.getItem('sessionMoves');
  //  if (sessionMoves.length != null) { 
  //   setChallengeMoves(sessionMoves)
  //  }
  


}, []);

 
const handleCardClick = (card) => {
    // || isLocked || flippedCards.length === 2
    // Prevent clicking an already flipped or matched card
  if (card.isFlipped || card.isMatched  ) {
    return;
  }
  
  //Check if User have enough coin to play
  if (coinEarn < 5  ) {
    return;
  }
  


  // Update card flipped state
  const newCards = cards.map((cardItem) => {
    if (cardItem.id === card.id) {
      return {
        ...cardItem,
        isFlipped: true
      };
    }

    return cardItem;
  });

  setCards(newCards);   

  const newFlippedCards = [...flippedCards, card.id];
  setFlippedCards(newFlippedCards);

    //Check if two cards are flipped
    if (flippedCards.length === 1)
    { 
      console.log("Flipped Cards: ", flippedCards.length);
       setIsLocked(true);
       const firstCard = cards[flippedCards[0]];
      
        if (firstCard.value === card.value)
        {
            setTimeout(() => {
              //  alert("Matched");
              setMatcheddCards((prev) => [  ...prev, firstCard.id, card.id ]);
              setScore((prev => prev + 1))
              setCards((prev) => prev.map((cardItem) => {
                    if (cardItem.id === card.id || cardItem.id === firstCard.id) {
                      return {  ...cardItem,  isMatched: true  };
                    } else {
                      return cardItem;
                    }

                  
                })
              ); 
              setFlippedCards([]);  
              setIsLocked(false);
          }, 500);  
        } 
        else 
        {
          //Flip back card 1 , card 2
          setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
              if (newFlippedCards.includes(c.id) || c.id === card.id) {
                return {...c, isFlipped: false };
              }else {
                return c;
              }
          });
            setCards(flippedBackCard);
            setFlippedCards([]);
          }, 1000);
          
        }
        setMoves((prev => prev + 1))
      

    }

   



};  

const isGameComplete = matcheddCards.length === cardValues.length;

    return{
      cards,
      score, 
      moves, 
      coinEarn,
      coinEarn,diamond,
      isGameComplete,
      initializeGame,
      handleCardClick,
      challengeMoves,
      levelChallenge,
      gameWon,
      matcheddCards, 
      changeGameLevel, 
      openAlert,
      AlertHandler,
      AlertClose, 
      addCoinScore,
      deductCoinScore,
    };

}