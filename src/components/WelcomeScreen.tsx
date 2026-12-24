"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { worlds } from "@/data/worlds";
import { Ananse } from "./Ananse";
import styles from "./WelcomeScreen.module.css";

// One entry per story scene: SC-02 to SC-05.
const LINES = [
  "Ei! Hello there, little explorer! I've been waiting for you!",
  "My name is Ananse. I love stories, puzzles, adventures and discovering amazing things. And I think you and I are going to have a wonderful adventure together!",
  "There are so many things to discover here. Numbers, stories, words, feelings and puzzles! But first, I need to ask you something.",
  "Before we begin — is a grown-up helping you today?",
];

const PREVIEW_LINE = "That's okay! You can look around, but we'll need a grown-up to help set up your adventure properly.";

const REVEAL = 2; // index of SC-04
const GUARDIAN = 3; // index of SC-05

// Temporary narration using the browser's voice, until a voice is recorded.
function speak(line: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(line));
}

function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

export function WelcomeScreen() {
  // null means the Start screen is showing.
  const [scene, setScene] = useState<number | null>(null);
  const [sound, setSound] = useState(true);
  const [captions, setCaptions] = useState(true);

  const [path, setPath] = useState<"adult" | "preview" | null>(null);

  // Stop the voice if the child leaves the page.
  useEffect(() => stopSpeaking, []);

  function show(next: number) {
    setScene(next);
    if (sound) speak(LINES[next]);
  }

  function chooseAdult() {
    stopSpeaking();
    setPath("adult");
  }

  function choosePreview() {
    setPath("preview");
    if (sound) speak(PREVIEW_LINE);
  }

  function leavePreview() {
    stopSpeaking();
    setPath(null);
    setScene(null);
  }

  function toggleSound() {
    if (sound) stopSpeaking();
    setSound(!sound);
  }

  const line = path === "preview" ? PREVIEW_LINE : scene === null ? "" : LINES[scene];

  // A separate, calmer look so adult screens are never mistaken for child screens.
  if (path === "adult") {
    return (
      <main className={styles.adult}>
        <h1>For the grown-up</h1>
        <p>Account setup and consent are not built yet. Nothing has been saved.</p>
        <button type="button" onClick={() => setPath(null)}>
          Back
        </button>
      </main>
    );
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

      {scene !== null ? (
        <>
          <div className={styles.drop}>
            <Ananse className={styles.ananse} />
          </div>
          {scene === 1 && <span className={styles.bird} aria-hidden="true">🐦</span>}
          {scene === REVEAL && (
            <ul className={styles.worlds}>
              {worlds.map((world, i) => (
                <li key={world.id} style={{ animationDelay: `${i * 0.5}s` }}>
                  {world.name}
                  <small>Later</small>
                </li>
              ))}
            </ul>
          )}
          {captions && (
            <p className={styles.caption} aria-live="polite">
              {line}
            </p>
          )}
          <div className={styles.actions}>
            {sound && (
              <button type="button" onClick={() => speak(line)}>
                Hear it again
              </button>
            )}
            {scene < GUARDIAN && (
              <>
                <button type="button" onClick={() => show(scene + 1)}>
                  Next
                </button>
                {/* Skip stops at the guardian check, never past it. */}
                <button type="button" onClick={() => show(GUARDIAN)}>
                  Skip story
                </button>
              </>
            )}
            {scene === GUARDIAN && path === null && (
              <>
                <button type="button" onClick={chooseAdult}>
                  👪 Yes! I&apos;m with my parent or guardian
                </button>
                <button type="button" onClick={choosePreview}>
                  👀 Not right now
                </button>
              </>
            )}
            {path === "preview" && (
              <>
                <Link href="/worlds">Look around</Link>
                <button type="button" onClick={leavePreview}>
                  Leave
                </button>
              </>
            )}
          </div>
        </>
      ) : (
        <div className={styles.intro}>
          <h1>HappySchool</h1>
          <button type="button" className={styles.start} onClick={() => show(0)}>
            Start
          </button>
        </div>
      )}
    </main>
  );
}
