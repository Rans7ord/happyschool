"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { Ananse } from "./Ananse";
import { CompanionArt, type Look } from "./CompanionArt";

const LINE =
  "Wow, look at your new friend! I think we're ready. Come on — there's a whole world waiting for us!";

// Temporary narration using the browser's voice, until a voice is recorded.
function speak() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(LINE));
}

function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

export function CompanionIntro() {
  const childId = useSearchParams().get("child");
  const router = useRouter();
  const [friend, setFriend] = useState<(Look & { species: string }) | null>(null);
  const [sound, setSound] = useState(true);
  const [message, setMessage] = useState("");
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
        if (!config?.bodyColor) return setMessage("Sign in as the parent and make a companion first.");
        setFriend(config);
        speak();
      });
    return stopSpeaking;
  }, [childId]);

  // The stage is saved only when the scene is finished, so leaving early replays it.
  async function finish() {
    if (!childId) return;
    setBusy(true);
    stopSpeaking();
    const { error } = await getSupabase()
      .from("child_onboarding")
      .update({ stage: "intro_complete", updated_at: new Date().toISOString() })
      .eq("child_id", childId)
      .eq("stage", "character_customised");
    if (error) {
      setMessage(error.message);
      setBusy(false);
      return;
    }
    router.push("/worlds");
  }

  function toggleSound() {
    if (sound) stopSpeaking();
    setSound(!sound);
  }

  return (
    <main style={{ textAlign: "center" }}>
      <h1>Meet your new friend</h1>
      {friend && (
        <>
          <div className="meet">
            <Ananse className="meet-ananse" />
            <div className="meet-friend">
              <CompanionArt species={friend.species} look={friend} />
            </div>
          </div>
          <p>{LINE}</p>
          <p>
            <button type="button" onClick={toggleSound}>
              Sound: {sound ? "on" : "off"}
            </button>{" "}
            {sound && (
              <button type="button" onClick={speak}>
                Hear it again
              </button>
            )}{" "}
            <button type="button" onClick={finish} disabled={busy}>
              Let&apos;s go!
            </button>
          </p>
        </>
      )}
      <p role="status">{message || (childId ? "" : "Choose a child first.")}</p>
      {!friend && <Link href="/parent">Parent page</Link>}
    </main>
  );
}
