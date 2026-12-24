"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

// Placeholder wording and version. Replace once the real privacy notice is approved.
const POLICY_VERSION = "test-0";

type Child = { id: string; nickname: string; class_level: string };

async function loadData() {
  const supabase = getSupabase();
  const [parent, consent, children] = await Promise.all([
    supabase.from("parents").select("id").single(),
    supabase.from("consent_records").select("id").is("withdrawn_at", null).limit(1),
    supabase.from("children").select("id, nickname, class_level").is("archived_at", null).order("created_at"),
  ]);
  const error = parent.error ?? consent.error ?? children.error;
  if (error) throw new Error(error.message);
  return {
    parentId: parent.data!.id as string,
    hasConsent: consent.data!.length > 0,
    children: children.data as Child[],
  };
}

export function ChildSetup() {
  const [data, setData] = useState<Awaited<ReturnType<typeof loadData>> | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(
    () => loadData().then(setData, (error: Error) => setMessage(error.message)),
    [],
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function addChild(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data) return;
    const element = event.currentTarget;
    const form = new FormData(element);
    const nickname = String(form.get("nickname")).trim();
    if (!nickname) return setMessage("Enter a nickname.");

    setBusy(true);
    setMessage("");
    const supabase = getSupabase();

    let error = null;
    if (!data.hasConsent) {
      ({ error } = await supabase
        .from("consent_records")
        .insert({ parent_id: data.parentId, policy_version: POLICY_VERSION }));
    }
    if (!error) {
      ({ error } = await supabase
        .from("children")
        .insert({ parent_id: data.parentId, nickname, class_level: form.get("class_level") }));
    }

    if (error) setMessage(error.message);
    else element.reset();
    await refresh();
    setBusy(false);
  }

  if (!data) return <p role="alert">{message || "Loading…"}</p>;

  return (
    <section>
      <h2>Children</h2>
      {data.children.length === 0 && <p>No child profiles yet.</p>}
      <ul>
        {data.children.map((child) => (
          <li key={child.id}>
            {child.nickname} ({child.class_level.toUpperCase()}){" "}
            <Link href={`/handover?child=${child.id}`}>Pass to {child.nickname}</Link>
          </li>
        ))}
      </ul>

      <h2>Add a child</h2>
      <form onSubmit={addChild}>
        <p>
          <label>
            Nickname (not a full name) <input name="nickname" maxLength={30} required />
          </label>
        </p>
        <p>
          <label>
            Class{" "}
            <select name="class_level" required defaultValue="">
              <option value="" disabled>
                Choose together
              </option>
              <option value="kg1">KG1</option>
              <option value="kg2">KG2</option>
            </select>
          </label>
        </p>
        {!data.hasConsent && (
          <p>
            <label>
              <input type="checkbox" required /> TEST ONLY: I am this child&apos;s parent or guardian and I agree
              to a profile being stored.
            </label>
          </p>
        )}
        <button type="submit" disabled={busy}>
          Add child
        </button>
      </form>
      <p role="alert">{message}</p>
    </section>
  );
}
