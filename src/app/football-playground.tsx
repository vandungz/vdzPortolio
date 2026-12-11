"use client";

import { useState, type CSSProperties } from "react";

const players = [
  { name: "Back", x: 18, y: 52 },
  { name: "Midfield", x: 46, y: 28 },
  { name: "Wing", x: 76, y: 54 },
  { name: "Forward", x: 54, y: 76 },
];

export default function FootballPlayground() {
  const [holder, setHolder] = useState(0);

  return (
    <div className="playground">
      <div className="pitch" role="group" aria-label="Interactive passing drill">
        <span className="pitch-line pitch-halfway" aria-hidden="true" />
        <span className="pitch-circle" aria-hidden="true" />
        {players.map((player, index) => (
          <button
            className="player"
            type="button"
            key={player.name}
            style={{ "--player-x": `${player.x}%`, "--player-y": `${player.y}%` } as CSSProperties}
            aria-pressed={holder === index}
            onClick={() => setHolder(index)}
          >
            {player.name}
          </button>
        ))}
        <span
          className="ball"
          style={{ "--ball-x": `${players[holder].x}%`, "--ball-y": `${players[holder].y}%` } as CSSProperties}
          aria-hidden="true"
        />
      </div>
      <p className="play-status" aria-live="polite">Ball with {players[holder].name.toLowerCase()}.</p>
    </div>
  );
}
