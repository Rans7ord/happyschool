import type { Metadata } from "next";
import { Suspense } from "react";
import { CompanionPicker } from "@/components/CompanionPicker";

export const metadata: Metadata = { title: "Choose a companion | HappySchool" };

export default function CompanionPage() {
  return (
    <Suspense fallback={<main>Loading…</main>}>
      <CompanionPicker />
    </Suspense>
  );
}
