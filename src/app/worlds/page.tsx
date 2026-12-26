import type { Metadata } from "next";
import Link from "next/link";
import { MapGuide } from "@/components/MapGuide";
import { StarCount } from "@/components/StarCount";
import { WorldMap } from "@/components/WorldMap";

export const metadata: Metadata = { title: "Worlds | HappySchool" };

export default function WorldsPage() {
  return (
    <main className="worlds-page">
      <header>
        <Link className="home" href="/">
          Back home
        </Link>
        <h1>Choose a world</h1>
        <StarCount />
      </header>
      <WorldMap play />
      <MapGuide />
    </main>
  );
}
