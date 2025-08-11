'use client';

import Link from "next/link";
import { useState } from "react";

export default function LeaderboardPage() {
  const [leaderboard] = useState(() => {
    if (typeof window !== "undefined") {
      const scores = JSON.parse(localStorage.getItem("leaderboard") || "[]");
      scores.sort((a, b) => b.score - a.score);
      return scores;
    }
    return [];
  });

  return (
    <div className="main">
      <h1>Leaderboard</h1>
      <Link
        className="link"
        href="/">
        Back to Game
      </Link>

      <table
        className="table">
        <thead className="t-head">
          <tr >
            <th className="heading">Rank</th>
            <th className="heading">Name</th>
            <th className="heading">Score</th>
          </tr>
        </thead>
        <tbody className="tbody">
          {leaderboard.map((p, i) => (
            <tr key={i} className="tr">
              <td className="td">{i + 1}</td>
              <td className="td">{p.name}</td>
              <td className="td">{p.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
