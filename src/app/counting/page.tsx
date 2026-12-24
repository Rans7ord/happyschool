import type { Metadata } from "next";
import { CountingGame } from "@/components/CountingGame";

export const metadata: Metadata = { title: "Counting | HappySchool" };

export default function CountingPage() {
  return <CountingGame />;
}
