"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { finishAttempt, saveAnswer, startAttempt } from "@/lib/progress";
import styles from "./CountingGame.module.css";

// Test questions. A teacher should review the real ones.
const QUESTIONS = [
  { icon: "🥭", name: "mangoes", answer: 2, choices: [1, 2, 3] },
  { icon: "🐟", name: "fish", answer: 4, choices: [3, 4, 5] },
  { icon: "⭐", name: "stars", answer: 3, choices: [3, 5, 2] },
  { icon: "🍌", name: "bananas", answer: 5, choices: [4, 6, 5] },
  { icon: "🐞", name: "ladybirds", answer: 7, choices: [7, 6, 8] },
];

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

export function CountingGame() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const question = QUESTIONS[index];
  const attempt = useRef<Promise<string | null> | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);

  // Saving runs in the background, so the child never waits for it.
  async function record(choice: number) {
    const last = index === QUESTIONS.length - 1;
    const isCorrect = choice === question.answer;
    try {
      attempt.current ??= startAttempt("counting", 1);
      const id = await attempt.current;
      if (!id) return;
      await saveAnswer(id, index, choice, isCorrect);
      if (last && isCorrect) await finishAttempt(id);
    } catch {
      setSaveFailed(true);
    }
  }

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!question) {
    return (
      <main className={styles.game}>
        <h1>Well done!</h1>
        <p className={styles.objects}>{"⭐".repeat(QUESTIONS.length)}</p>
        <p>You finished all the counting.</p>
        {saveFailed && <p>Grown-up: progress was not saved.</p>}
        <button type="button" onClick={() => { attempt.current = null; setPicked(null); setIndex(0); }}>
          Play again
        </button>
        <Link href="/worlds">Back to the worlds</Link>
      </main>
    );
  }

  const prompt = `How many ${question.name}?`;
  const correct = picked === question.answer;
  const feedback =
    picked === null ? "" : correct ? `Yes! ${question.answer} ${question.name}.` : "Nearly. Touch each one and count again.";

  function choose(choice: number) {
    setPicked(choice);
    record(choice);
    speak(choice === question.answer ? `Yes! ${choice} ${question.name}.` : "Nearly. Count again.");
  }

  return (
    <main className={styles.game}>
      <Link href="/worlds">Leave</Link>
      <h1>{prompt}</h1>
      <button type="button" onClick={() => speak(prompt)}>
        🔊 Hear the question
      </button>
      <p className={styles.objects} role="img" aria-label={`${question.answer} ${question.name}`}>
        {question.icon.repeat(question.answer)}
      </p>
      <div className={styles.choices}>
        {question.choices.map((choice) => (
          <button key={choice} type="button" disabled={correct} onClick={() => choose(choice)}>
            {choice}
          </button>
        ))}
      </div>
      <p role="status">{feedback}</p>
      {correct && (
        <button
          type="button"
          onClick={() => {
            setPicked(null);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      )}
    </main>
  );
}
