"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { Ananse } from "./Ananse";

type Answer = { question_index: number; is_correct: boolean; created_at: string };
type Attempt = { started_at: string; completed_at: string | null; answer_events: Answer[] };
type Child = { id: string; nickname: string; attempts: Attempt[] };

function summarise(attempts: Attempt[]) {
  let questions = 0;
  let firstTime = 0;
  for (const attempt of attempts) {
    const first = new Map<number, boolean>();
    const inOrder = [...attempt.answer_events].sort((a, b) => a.created_at.localeCompare(b.created_at));
    for (const answer of inOrder) {
      if (!first.has(answer.question_index)) first.set(answer.question_index, answer.is_correct);
    }
    questions += first.size;
    firstTime += [...first.values()].filter(Boolean).length;
  }
  return {
    finished: attempts.filter((attempt) => attempt.completed_at).length,
    questions,
    firstTime,
    last: attempts.map((attempt) => attempt.started_at).sort().at(-1),
  };
}

export function ParentProgress() {
  const [children, setChildren] = useState<Child[] | null>(null);
  const [message, setMessage] = useState("Loading…");

  useEffect(() => {
    // The access rules limit this to the signed-in parent's own children.
    getSupabase()
      .from("children")
      .select("id, nickname, attempts(started_at, completed_at, answer_events(question_index, is_correct, created_at))")
      .is("archived_at", null)
      .order("created_at")
      .then(({ data, error }) => {
        if (error) return setMessage("Could not load progress. Sign in on the parent page and try again.");
        setChildren(data as unknown as Child[]);
        setMessage("");
      });
  }, []);

  return (
    <main className="adult">
      <Ananse className="parent-ananse" />
      <h1>Progress</h1>
      <p role="status">{message}</p>
      {children?.length === 0 && <p>No child profiles yet.</p>}
      {children?.map((child) => {
        const summary = summarise(child.attempts);
        return (
          <section key={child.id}>
            <h2>{child.nickname}</h2>
            {summary.last ? (
              <ul>
                <li>Counting games finished: {summary.finished}</li>
                <li>
                  Questions right first time: {summary.firstTime} of {summary.questions}
                </li>
                <li>Last played: {new Date(summary.last).toLocaleDateString("en-GB", { dateStyle: "medium" })}</li>
              </ul>
            ) : (
              <p>Nothing played yet.</p>
            )}
          </section>
        );
      })}
      <Link href="/parent">Back to the parent page</Link>
    </main>
  );
}
