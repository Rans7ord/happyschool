"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { getSupabase } from "@/lib/supabase";

// Emoji stand in until the companion art is approved.
const COMPANIONS = [
  { id: "owl", name: "Owl", icon: "🦉" },
  { id: "robot", name: "Robot", icon: "🤖" },
  { id: "lion-cub", name: "Lion cub", icon: "🦁" },
  { id: "alien", name: "Alien", icon: "👽" },
  { id: "octopus", name: "Octopus", icon: "🐙" },
  { id: "chameleon", name: "Chameleon", icon: "🦎" },
];

export function CompanionPicker() {
  const childId = useSearchParams().get("child");
  const [selected, setSelected] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function save() {
    if (!childId) return;
    setBusy(true);
    setMessage("");
    const supabase = getSupabase();

    // Access rules mean only the signed-in parent's own child can match.
    const child = await supabase
      .from("children")
      .update({ character_config: { species: selected, schemaVersion: 1 } })
      .eq("id", childId)
      .select("id");

    let problem = child.error?.message;
    if (!problem && child.data?.length !== 1) problem = "Not saved. Sign in as this child's parent.";

    if (!problem) {
      // Only move forward: a later stage is left as it is.
      const stage = await supabase
        .from("child_onboarding")
        .update({ stage: "companion_selected", updated_at: new Date().toISOString() })
        .eq("child_id", childId)
        .eq("stage", "guardian_setup_complete");
      problem = stage.error?.message;
    }

    if (problem) setMessage(problem);
    else setSaved(true);
    setBusy(false);
  }

  return (
    <main>
      <h1>Who would you like to explore with?</h1>
      <fieldset>
        <legend>Companions</legend>
        {COMPANIONS.map((companion) => (
          <label key={companion.id} style={{ display: "block", padding: "0.75rem", fontSize: "1.5rem" }}>
            <input
              type="radio"
              name="companion"
              value={companion.id}
              checked={selected === companion.id}
              onChange={() => {
                setSelected(companion.id);
                setSaved(false);
              }}
            />{" "}
            <span aria-hidden="true">{companion.icon}</span> {companion.name}
          </label>
        ))}
      </fieldset>
      <p>
        <button type="button" onClick={save} disabled={!selected || !childId || busy}>
          Choose
        </button>
      </p>
      <p role="status">{saved ? "Your companion is saved." : message}</p>
      {saved && (
        <p>
          <Link href={`/creator?child=${childId}`}>Make it yours</Link>
        </p>
      )}
      <Link href="/parent">Back to the parent page</Link>
    </main>
  );
}
