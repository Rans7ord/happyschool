import type { Metadata } from "next";
import { Suspense } from "react";
import { Handover } from "@/components/Handover";

export const metadata: Metadata = { title: "Your turn | HappySchool" };

export default function HandoverPage() {
  return (
    <Suspense fallback={<main>Loading…</main>}>
      <Handover />
    </Suspense>
  );
}
