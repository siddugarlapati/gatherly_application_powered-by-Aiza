import { useState, useEffect } from 'react';
import { Brain, Gamepad2, Zap, Trophy, X } from 'lucide-react';
import { SOCKET_EVENTS } from '@gather/shared';
import { getSocket } from '../hooks/useSocket';
import { useRoomStore } from '../store/roomStore';
import './MiniGames.css';

interface GameState {
  type: 'trivia' | 'memory' | 'reaction' | null;
  active: boolean;
  currentQuestion?: string;
  options?: string[];
  answer?: string;
  scores: { [key: string]: number };
  memoryCards?: number[];
  flippedCards?: number[];
  matchedCards?: number[];
  reactionStart?: number;
}

const triviaQuestions = [
  { question: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Madrid'], answer: 'Paris' },
  { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], answer: 'Mars' },
  { question: 'What is 2 + 2?', options: ['3', '4', '5', '6'], answer: '4' },
  { question: 'Who painted the Mona Lisa?', options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Monet'], answer: 'Da Vinci' },
  { question: 'What is the largest ocean?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 'Pacific' },
  { question: 'How many continents are there?', options: ['5', '6', '7', '8'], answer: '7' },
  { question: 'What is the speed of light?', options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'], answer: '300,000 km/s' },
  { question: 'Who wrote Romeo and Juliet?', options: ['Dickens', 'Shakespeare', 'Austen', 'Hemingway'], answer: 'Shakespeare' },
];

export default function MiniGames() {
  const [gameState, setGameState] = useState<GameState>({ type: null, active: false, scores: {} });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [memoryFlipped, setMemoryFlipped] = useState<number[]>([]);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [reactionWaiting, setReactionWaiting] = useState(false);
  const { currentRoom } = useRoomStore();

  useEffect(() => {
    const socket = getSocket();

    socket?.on(SOCKET_EVENTS.GAME_STATE, (state: GameState) => {
      setGameState(state);
      setSelectedAnswer(null);
      setShowResult(false);
      setMemoryFlipped([]);
      setReactionTime(null);
      setReactionWaiting(false);
    });

    return () => {
      socket?.off(SOCKET_EVENTS.GAME_STATE);
    };
  }, []);

  const startTrivia = () => {
    const randomQuestion = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
    const socket = getSocket();
    
    socket?.emit(SOCKET_EVENTS.START_GAME, {
      roomId: currentRoom?.id,
      type: 'trivia',
      question: randomQuestion.question,
      options: randomQuestion.options,
      answer: randomQuestion.answer
    });
  };

  const startMemoryGame = () => {
    const cards = Array.from({ length: 16 }, (_, i) => Math.floor(i / 2));
    const shuffled = cards.sort(() => Math.random() - 0.5);
    
    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.START_GAME, {
      roomId: currentRoom?.id,
      type: 'memory',
      memoryCards: shuffled,
      matchedCards: []
    });
  };

  const startReactionGame = () => {
    const socket = getSocket();
    const delay = 2000 + Math.random() * 3000;
    
    setTimeout(() => {
      socket?.emit(SOCKET_EVENTS.START_GAME, {
        roomId: currentRoom?.id,
        type: 'reaction',
        reactionStart: Date.now()
      });
    }, delay);

    setReactionWaiting(true);
  };

  const handleTriviaAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.GAME_ACTION, {
      roomId: currentRoom?.id,
      action: 'answer',
      answer
    });
  };

  const handleMemoryCardClick = (index: number) => {
    if (memoryFlipped.length >= 2 || memoryFlipped.includes(index)) return;
    if (gameState.matchedCards?.includes(index)) return;

    const newFlipped = [...memoryFlipped, index];
    setMemoryFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const cards = gameState.memoryCards || [];
      
      if (cards[first] === cards[second]) {
        // Match!
        const socket = getSocket();
        socket?.emit(SOCKET_EVENTS.GAME_ACTION, {
          roomId: currentRoom?.id,
          action: 'match',
          cards: newFlipped
        });
        
        setTimeout(() => setMemoryFlipped([]), 500);
      } else {
        // No match
        setTimeout(() => setMemoryFlipped([]), 1000);
      }
    }
  };

  const handleReactionClick = () => {
    if (!gameState.reactionStart) return;
    
    const time = Date.now() - gameState.reactionStart;
    setReactionTime(time);
    setReactionWaiting(false);

    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.GAME_ACTION, {
      roomId: currentRoom?.id,
      action: 'reaction',
      time
    });
  };

  const endGame = () => {
    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.END_GAME, { roomId: currentRoom?.id });
    setGameState({ type: null, active: false, scores: {} });
  };

  if (!gameState.active) {
    return (
      <div className="mini-games-container">
        <div className="games-header">
          <h3>🎮 Mini Games</h3>
          <p>Choose a game to play with your friends!</p>
        </div>
        <div className="games-menu">
          <button onClick={startTrivia} className="game-card">
            <div className="game-icon trivia">
              <Brain size={32} />
            </div>
            <div className="game-info">
              <div className="game-title">Trivia Quiz</div>
              <div className="game-desc">Test your knowledge with fun questions</div>
            </div>
          </button>

          <button onClick={startMemoryGame} className="game-card">
            <div className="game-icon memory">
              <Gamepad2 size={32} />
            </div>
            <div className="game-info">
              <div className="game-title">Memory Match</div>
              <div className="game-desc">Find matching pairs of cards</div>
            </div>
          </button>

          <button onClick={startReactionGame} className="game-card">
            <div className="game-icon reaction">
              <Zap size={32} />
            </div>
            <div className="game-info">
              <div className="game-title">Reaction Time</div>
              <div className="game-desc">Test your reflexes!</div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Trivia Game
  if (gameState.type === 'trivia') {
    return (
      <div className="mini-games-container">
        <div className="game-header">
          <div>
            <h3>🧠 Trivia Quiz</h3>
            <p>Answer as fast as you can!</p>
          </div>
          <button onClick={endGame} className="close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="game-content">
          <div className="trivia-question">
            <div className="question-text">{gameState.currentQuestion}</div>
            <div className="trivia-options">
              {gameState.options?.map((option) => (
                <button
                  key={option}
                  onClick={() => !showResult && handleTriviaAnswer(option)}
                  disabled={showResult}
                  className={`trivia-option ${
                    showResult && option === gameState.answer
                      ? 'correct'
                      : showResult && option === selectedAnswer
                      ? 'incorrect'
                      : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="game-sidebar">
            <div className="scores-panel">
              <div className="scores-title">
                <Trophy size={18} />
                Scores
              </div>
              {Object.entries(gameState.scores).map(([player, score]) => (
                <div key={player} className="score-item">
                  <span>{player}</span>
                  <span className="score-value">{score}</span>
                </div>
              ))}
            </div>

            <button onClick={startTrivia} className="next-btn">
              Next Question →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Memory Game
  if (gameState.type === 'memory') {
    const emojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎻'];
    
    return (
      <div className="mini-games-container">
        <div className="game-header">
          <div>
            <h3>🎮 Memory Match</h3>
            <p>Find all matching pairs!</p>
          </div>
          <button onClick={endGame} className="close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="memory-grid">
          {gameState.memoryCards?.map((card, index) => (
            <button
              key={index}
              onClick={() => handleMemoryCardClick(index)}
              className={`memory-card ${
                memoryFlipped.includes(index) || gameState.matchedCards?.includes(index)
                  ? 'flipped'
                  : ''
              } ${gameState.matchedCards?.includes(index) ? 'matched' : ''}`}
              disabled={gameState.matchedCards?.includes(index)}
            >
              <div className="card-front">?</div>
              <div className="card-back">{emojis[card]}</div>
            </button>
          ))}
        </div>

        {gameState.matchedCards?.length === gameState.memoryCards?.length && (
          <div className="game-complete">
            <h2>🎉 Game Complete!</h2>
            <button onClick={startMemoryGame} className="play-again-btn">
              Play Again
            </button>
          </div>
        )}
      </div>
    );
  }

  // Reaction Game
  if (gameState.type === 'reaction') {
    return (
      <div className="mini-games-container">
        <div className="game-header">
          <div>
            <h3>⚡ Reaction Time</h3>
            <p>Click as fast as you can when it turns green!</p>
          </div>
          <button onClick={endGame} className="close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="reaction-game">
          {reactionWaiting ? (
            <div className="reaction-waiting">
              <div className="waiting-text">Wait for it...</div>
            </div>
          ) : gameState.reactionStart ? (
            <button
              onClick={handleReactionClick}
              className="reaction-target active"
            >
              <Zap size={48} />
              <div>CLICK NOW!</div>
            </button>
          ) : (
            <button onClick={startReactionGame} className="reaction-start">
              Start Reaction Test
            </button>
          )}

          {reactionTime && (
            <div className="reaction-result">
              <div className="result-time">{reactionTime}ms</div>
              <div className="result-label">
                {reactionTime < 200 ? '🔥 Lightning Fast!' :
                 reactionTime < 300 ? '⚡ Very Quick!' :
                 reactionTime < 400 ? '👍 Good!' :
                 '🐌 Keep Practicing!'}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
