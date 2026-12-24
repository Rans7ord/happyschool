import type { Metadata } from "next";
import { ParentAccount } from "@/components/ParentAccount";

export const metadata: Metadata = { title: "For parents | HappySchool" };

export default function ParentPage() {
  return <ParentAccount />;
}
