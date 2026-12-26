"use client";

import { Ananse } from "./Ananse";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clearPlayingChild } from "@/lib/progress";
import { getSupabase } from "@/lib/supabase";

// Lasts until the page is reloaded or the device is handed to a child.
let unlocked = false;
export const lockParent = () => {
  unlocked = false;
};

// Keeps children out of the grown-up screens. It runs in the browser, so it is
// not a security boundary: the database access rules are.
export function ParentGate({ children }: { children: React.ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Checking…");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getSupabase()
      .auth.getSession()
      .then(({ data }) => {
        // Nobody signed in: there is nothing to protect yet.
        if (!data.session) unlocked = true;
        else setEmail(data.session.user.email ?? "");
        setOpen(unlocked);
        setMessage("");
      });
  }, []);

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email === null) return;
    const password = String(new FormData(event.currentTarget).get("password"));
    setBusy(true);
    setMessage("");
    const { error } = await getSupabase().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMessage(error.message);
    unlocked = true;
    clearPlayingChild();
    setOpen(true);
  }

  if (open) return children;

  return (
    <main className="adult">
      <Ananse className="parent-ananse" />
      <h1>Grown-ups only</h1>
      {email !== null && (
        <form onSubmit={unlock}>
          <p>
            <label>
              Password for {email}{" "}
              <input name="password" type="password" autoComplete="current-password" required />
            </label>
          </p>
          <button type="submit" disabled={busy}>
            Continue
          </button>
        </form>
      )}
      <p role="alert">{message}</p>
      <Link href="/worlds">Back to the worlds</Link>
    </main>
  );
}
