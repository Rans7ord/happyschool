"use client";

import { Ananse } from "./Ananse";
import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clearPlayingChild } from "@/lib/progress";
import { getSupabase } from "@/lib/supabase";
import { ChildSetup } from "./ChildSetup";

export function ParentAccount() {
  const [session, setSession] = useState<Session | null>(null);
  const [message, setMessage] = useState("");
  const [profile, setProfile] = useState("Checking your profile…");
  const [busy, setBusy] = useState(false);
  const userId = session?.user.id;

  useEffect(() => {
    const { data } = getSupabase().auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  // Make sure the signed-in adult has a row in `parents`.
  useEffect(() => {
    if (!userId) return;

    async function ensureParent() {
      const supabase = getSupabase();
      const found = await supabase.from("parents").select("id").maybeSingle();
      if (found.error) return setProfile(`Error: ${found.error.message}`);

      if (!found.data) {
        const added = await supabase.from("parents").insert({ auth_user_id: userId });
        // 23505 means the row already exists, which is fine.
        if (added.error && added.error.code !== "23505") {
          return setProfile(`Error: ${added.error.message}`);
        }
      }
      setProfile("Parent profile is ready.");
    }

    ensureParent();
  }, [userId]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const action = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));

    setBusy(true);
    setMessage("");
    const auth = getSupabase().auth;

    if (action === "signup") {
      const { data, error } = await auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/parent` },
      });
      if (error) setMessage(error.message);
      else if (!data.session) setMessage("Check your email to confirm your account.");
    } else {
      const { error } = await auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
    }
    setBusy(false);
  }

  async function signOut() {
    clearPlayingChild();
    const { error } = await getSupabase().auth.signOut();
    setMessage(error ? error.message : "");
    setProfile("Checking your profile…");
  }

  if (session) {
    return (
      <main className="adult">
        <Ananse className="parent-ananse" />
        <h1>For parents</h1>
        <p>Signed in as {session.user.email}</p>
        <p role="status">{profile}</p>
        <p>
          <Link href="/parent/progress">See progress</Link>
        </p>
        {profile === "Parent profile is ready." && <ChildSetup key={userId} />}
        <button type="button" onClick={signOut}>
          Sign out
        </button>
        <p role="alert">{message}</p>
      </main>
    );
  }

  return (
    <main className="adult">
      <Ananse className="parent-ananse" />
      <h1>For parents</h1>
      <p>Testing only. Use your own details.</p>
      <form onSubmit={submit}>
        <p>
          <label>
            Email <input name="email" type="email" autoComplete="email" required />
          </label>
        </p>
        <p>
          <label>
            Password{" "}
            <input name="password" type="password" autoComplete="current-password" minLength={8} required />
          </label>
        </p>
        <button type="submit" value="signin" disabled={busy}>
          Sign in
        </button>{" "}
        <button type="submit" value="signup" disabled={busy}>
          Create account
        </button>
      </form>
      <p role="alert">{message}</p>
    </main>
  );
}
