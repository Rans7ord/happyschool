"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { CompanionArt, OPTIONS, type Look } from "./CompanionArt";

type Part = keyof typeof OPTIONS;

const LABELS: Record<Part, string> = { bodyColor: "Body colour", eyes: "Eyes", mouth: "Mouth", pattern: "Pattern" };
const DEFAULT: Look = { bodyColor: "teal", eyes: "round", mouth: "smile", pattern: "none" };
const PARTS = Object.keys(OPTIONS) as Part[];

export function CharacterCreator() {
  const childId = useSearchParams().get("child");
  const router = useRouter();
  const [species, setSpecies] = useState("");
  const [look, setLook] = useState<Look>(DEFAULT);
  const [message, setMessage] = useState("Loading…");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!childId) return;
    getSupabase()
      .from("children")
      .select("character_config")
      .eq("id", childId)
      .maybeSingle()
      .then(({ data, error }) => {
        const config = data?.character_config;
        if (error) return setMessage(error.message);
        if (!config?.species) return setMessage("Sign in as the parent and choose a companion first.");
        setSpecies(config.species);
        setLook({ ...DEFAULT, ...config });
        setMessage("");
      });
  }, [childId]);

  function change(next: Look) {
    setLook(next);
    setMessage("");
  }

  function randomise() {
    const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
    change(Object.fromEntries(PARTS.map((part) => [part, pick(OPTIONS[part])])) as Look);
  }

  async function confirm() {
    if (!childId) return;
    setBusy(true);
    const supabase = getSupabase();
    const config = { species, schemaVersion: 1, ...Object.fromEntries(PARTS.map((part) => [part, look[part]])) };

    const child = await supabase.from("children").update({ character_config: config }).eq("id", childId).select("id");
    let problem = child.error?.message;
    if (!problem && child.data?.length !== 1) problem = "Not saved. Sign in as this child's parent.";

    if (!problem) {
      const stage = await supabase
        .from("child_onboarding")
        .update({ stage: "character_customised", updated_at: new Date().toISOString() })
        .eq("child_id", childId)
        .eq("stage", "companion_selected");
      problem = stage.error?.message;
    }

    if (!problem) return router.push(`/meet?child=${childId}`);
    setMessage(problem);
    setBusy(false);
  }

  return (
    <main style={{ textAlign: "center" }}>
      <h1>Make your companion</h1>
      {species && (
        <>
          <CompanionArt species={species} look={look} />
          {PARTS.map((part) => (
            <fieldset key={part}>
              <legend>{LABELS[part]}</legend>
              {OPTIONS[part].map((option) => (
                <label key={option} style={{ display: "inline-block", padding: "0.75rem" }}>
                  <input
                    type="radio"
                    name={part}
                    checked={look[part] === option}
                    onChange={() => change({ ...look, [part]: option })}
                  />{" "}
                  {option}
                </label>
              ))}
            </fieldset>
          ))}
          <p>
            <button type="button" onClick={randomise}>
              Randomise
            </button>{" "}
            <button type="button" onClick={() => change(DEFAULT)}>
              Reset
            </button>{" "}
            <button type="button" onClick={confirm} disabled={busy}>
              Confirm
            </button>
          </p>
        </>
      )}
      <p role="status">{message}</p>
      <Link href="/worlds">See the worlds</Link>
    </main>
  );
}
