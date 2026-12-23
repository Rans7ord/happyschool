"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Ananse } from "./Ananse";
import styles from "./WelcomeScreen.module.css";

const LINE = "Ei! Hello there, little explorer! I've been waiting for you!";

// Temporary narration using the browser's voice, until a voice is recorded.
function speak() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(LINE));
}

function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

export function WelcomeScreen() {
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(true);
  const [captions, setCaptions] = useState(true);

  // Stop the voice if the child leaves the page.
  useEffect(() => stopSpeaking, []);

  function start() {
    setStarted(true);
    if (sound) speak();
  }

  function toggleSound() {
    if (sound) stopSpeaking();
    setSound(!sound);
  }

  return (
    <main className={styles.scene}>
      <div className={styles.fireflies} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 97}%`, top: `${(i * 23) % 70}%`, animationDelay: `${i * 0.4}s` }} />
        ))}
      </div>

      <div className={styles.toggles}>
        <button type="button" aria-pressed={sound} onClick={toggleSound}>
          Sound: {sound ? "on" : "off"}
        </button>
        <button type="button" aria-pressed={captions} onClick={() => setCaptions(!captions)}>
          Captions: {captions ? "on" : "off"}
        </button>
      </div>

      {started ? (
        <>
          <div className={styles.drop}>
            <Ananse className={styles.ananse} />
          </div>
          {captions && <p className={styles.caption}>{LINE}</p>}
          <div className={styles.actions}>
            {sound && (
              <button type="button" onClick={speak}>
                Hear it again
              </button>
            )}
            <Link href="/worlds">Skip to the worlds</Link>
          </div>
        </>
      ) : (
        <div className={styles.intro}>
          <h1>HappySchool</h1>
          <button type="button" className={styles.start} onClick={start}>
            Start
          </button>
        </div>
      )}
    </main>
  );
}
