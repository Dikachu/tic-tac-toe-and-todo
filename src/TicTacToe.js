import { useState } from 'react';
import './TicTacToe.css';

function Square({ value, onSquareClick, isDisabled }) {
  return (
    <button
      className={`square ${value || ''}`}
      onClick={onSquareClick}
      disabled={isDisabled}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (squares.every(square => square !== null)) {
    status = "It's a draw!";
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Square
            key={i}
            value={squares[i]}
            onSquareClick={() => handleClick(i)}
            isDisabled={squares[i] !== null || winner !== null}
          />
        ))}
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// Main Game Component
function TicTacToe() {
  // State for game history - array of board states
  const [history, setHistory] = useState([Array(9).fill(null)]);
  
  // Current move number (index in history array)
  const [currentMove, setCurrentMove] = useState(0);
  
  // X plays on even moves (0, 2, 4...), O on odd moves (1, 3, 5...)
  const xIsNext = currentMove % 2 === 0;
  
  // Current board state
  const currentSquares = history[currentMove];

  // Handle a move
  function handlePlay(nextSquares) {
    // Create new history up to current move, discarding any "future" moves
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  // Jump to a specific move in history
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Reset the game
  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  // Generate list of moves
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Go to move #${move}`;
    } else {
      description = 'Go to game start';
    }

    return (
      <li key={move}>
        <button
          className={`move-button ${move === currentMove ? 'current' : ''}`}
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      <button className="reset-button" onClick={resetGame}>
        Reset Game
      </button>
      <div className="game-info">
        <h2>Game History</h2>
        <ol className="move-list">{moves}</ol>
      </div>
    </div>
  );
}

export default TicTacToe;