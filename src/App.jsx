import { useState } from "react";
import "./App.css";
import { makeShuffledDeck } from "./utils.jsx";
import PlayingCard from "./components/PlayingCard.jsx";

function App() {
  const [cardDeck, setCardDeck] = useState(makeShuffledDeck());
  const [currCards, setCurrCards] = useState([]);

  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  const [gameOver, setGameOver] = useState(false);
  const [winnerMessage, setWinnerMessage] = useState("");

  const dealCards = () => {
    if (gameOver || cardDeck.length < 2) {
      endGame();
      return;
    }

    const newDeck = [...cardDeck];
    const card1 = newDeck.pop(); // Player 1
    const card2 = newDeck.pop(); // Player 2

    setCardDeck(newDeck);
    setCurrCards([card1, card2]);

    if (card1.rank > card2.rank) {
      setPlayer1Score((prev) => prev + 1);
    } else if (card2.rank > card1.rank) {
      setPlayer2Score((prev) => prev + 1);
      // tie → no points
    }

    if (newDeck.length < 2) {
      endGame();
    }
  };

  const endGame = () => {
    setGameOver(true);

    if (player1Score > player2Score) {
      setWinnerMessage(`Player 1 wins! 🎉 (${player1Score} – ${player2Score})`);
    } else if (player2Score > player1Score) {
      setWinnerMessage(`Player 2 wins! 🎉 (${player2Score} – ${player1Score})`);
    } else {
      setWinnerMessage(`Tie game! (${player1Score} – ${player2Score})`);
    }
  };

  const restartGame = () => {
    setCardDeck(makeShuffledDeck());
    setCurrCards([]);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setGameOver(false);
    setWinnerMessage("");
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>High Card Game</h1>

        <div className="score-board">
          <div className="score">Player 1: {player1Score}</div>
          <div className="score">Player 2: {player2Score}</div>
        </div>

        <div className="cards-area">
          <div className="player-area">
            <h3>Player 1</h3>
            <PlayingCard card={currCards[0]} label="Player 1" />
          </div>

          <div className="vs">VS</div>

          <div className="player-area">
            <h3>Player 2</h3>
            <PlayingCard card={currCards[1]} label="Player 2" />
          </div>
        </div>

        {gameOver ? (
          <div className="game-over">
            <h2>{winnerMessage}</h2>
            <button onClick={restartGame} className="restart-btn">
              Play Again
            </button>
          </div>
        ) : (
          <button
            onClick={dealCards}
            disabled={cardDeck.length < 2}
            className="deal-btn"
          >
            Deal Cards
          </button>
        )}

        {cardDeck.length === 0 && !gameOver && (
          <p style={{ marginTop: "20px" }}>No cards left!</p>
        )}
      </header>
    </div>
  );
}

export default App;