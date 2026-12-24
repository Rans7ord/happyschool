"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { setPlayingChild } from "@/lib/progress";
import { Ananse } from "./Ananse";

export function Handover() {
  const childId = useSearchParams().get("child");

  return (
    <main className="handover">
      <h1>All set, grown-up!</h1>
      <p>Now pass the device to your child. They choose and create their own companion. You can help.</p>
      <Ananse className="handover-art" />
      <p>“Your turn, little explorer!”</p>
      {childId ? (
        <Link className="big-button" href={`/companion?child=${childId}`} onClick={() => setPlayingChild(childId)}>
          I’m the explorer
        </Link>
      ) : (
        <Link href="/parent">Choose a child first</Link>
      )}
    </main>
  );
}
