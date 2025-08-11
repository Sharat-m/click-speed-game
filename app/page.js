'use client';
import Link from "next/link";
import { useState, useRef } from "react";

export default function Home() {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [name, setName] = useState("");

  const timerRef = useRef(null);
  const clicksRef = useRef(0);
  const gameEndedRef = useRef(false);
  const startGame = () => {
    if (!name.trim()) {
      alert("Enter your name before starting!");
      return;
    }
    setClicks(0);
    clicksRef.current = 0;
    setTimeLeft(10);
    setPlaying(true);
    gameEndedRef.current = false;
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setPlaying(false);

          if (!gameEndedRef.current) {
            saveScore(clicksRef.current);
            gameEndedRef.current = true;
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const saveScore = (finalScore) => {
    let scores = JSON.parse(localStorage.getItem("leaderboard") || "[]");

    const existingIndex = scores.findIndex(s => s.name === name);
    if (existingIndex !== -1) {
      scores[existingIndex].score = Math.max(scores[existingIndex].score, finalScore);
    } else {
      scores.push({ name, score: finalScore });
    }

    localStorage.setItem("leaderboard", JSON.stringify(scores));
  };

  return (
    <div className="main">
      <h1>Click Speed Challenge</h1>
      <input
        className="text-field"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, margin: 10 }}
      />
      <h2>Time Left: {timeLeft}s</h2>
      <h2>Clicks: {clicks}</h2>

      <div className="button-section">
        <button
          className="button"
          onClick={startGame}
        >
          Start Game
        </button>

        <button
          className="button-clickme"
          onClick={() => {
            if (playing) {
              setClicks(c => {
                const updated = c + 1;
                clicksRef.current = updated;
                return updated;
              });
            }
          }}
          disabled={!playing}
        >
          Click Me!
        </button>
      </div>

      <div className="button-leaderboard">
        <Link

          href="/leaderboard">View Scores</Link>
      </div>
    </div>
  );
}
