import type { Metadata } from "next";
import Link from "next/link";
import { StarCount } from "@/components/StarCount";
import { WorldCard } from "@/components/WorldCard";
import { worlds } from "@/data/worlds";

export const metadata: Metadata = { title: "Worlds | HappySchool" };

export default function WorldsPage() {
  return (
    <main>
      <Link href="/">Back home</Link>
      <h1>Worlds</h1>
      <StarCount />
      <ul className="world-list">
        {worlds.map((world) => (
          <WorldCard key={world.id} world={world} />
        ))}
      </ul>
    </main>
  );
}