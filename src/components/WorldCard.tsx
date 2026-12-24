import Link from "next/link";
import type { World } from "@/data/worlds";

export function WorldCard({ world }: { world: World }) {
  return (
    <li className="world-card">
      <h2>{world.name}</h2>
      <p>{world.area}</p>
      {world.id === "number-kingdom" ? (
        <Link className="big-button" href="/counting">
          Play counting
        </Link>
      ) : (
        <p>Coming later</p>
      )}
    </li>
  );
}