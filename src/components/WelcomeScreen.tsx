"use client";

import { useState } from "react";

export function WelcomeScreen() {
  const [sound, setSound] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [started, setStarted] = useState(false);

  return (
    <main className="welcome">
      <h1>HappySchool</h1>

      <button type="button" className="start-button" onClick={() => setStarted(true)}>
        Start
      </button>

      <p role="status">{started ? "Ananse is coming soon." : ""}</p>

      <div className="toggles">
        <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>
          Sound: {sound ? "on" : "off"}
        </button>
        <button type="button" aria-pressed={captions} onClick={() => setCaptions(!captions)}>
          Captions: {captions ? "on" : "off"}
        </button>
      </div>
    </main>
  );
}