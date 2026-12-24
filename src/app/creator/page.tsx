import type { Metadata } from "next";
import { Suspense } from "react";
import { CharacterCreator } from "@/components/CharacterCreator";

export const metadata: Metadata = { title: "Make your companion | HappySchool" };

export default function CreatorPage() {
  return (
    <Suspense fallback={<main>Loading…</main>}>
      <CharacterCreator />
    </Suspense>
  );
}
