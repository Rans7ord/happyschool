import type { Metadata } from "next";
import { WelcomeScreen } from "@/components/WelcomeScreen";

export const metadata: Metadata = { title: "Welcome | HappySchool" };

export default function WelcomePage() {
  return <WelcomeScreen />;
}
