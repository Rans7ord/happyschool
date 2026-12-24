import type { Metadata } from "next";
import { Suspense } from "react";
import { CompanionIntro } from "@/components/CompanionIntro";

export const metadata: Metadata = { title: "Meet your friend | HappySchool" };

export default function MeetPage() {
  return (
    <Suspense fallback={<main>Loading…</main>}>
      <CompanionIntro />
    </Suspense>
  );
}
