import type { Metadata } from "next";
import { ParentAccount } from "@/components/ParentAccount";
import { ParentGate } from "@/components/ParentGate";

export const metadata: Metadata = { title: "For parents | HappySchool" };

export default function ParentPage() {
  return (
    <ParentGate>
      <ParentAccount />
    </ParentGate>
  );
}
