import type { Metadata } from "next";
import { ParentGate } from "@/components/ParentGate";
import { ParentProgress } from "@/components/ParentProgress";

export const metadata: Metadata = { title: "Progress | HappySchool" };

export default function ProgressPage() {
  return (
    <ParentGate>
      <ParentProgress />
    </ParentGate>
  );
}
