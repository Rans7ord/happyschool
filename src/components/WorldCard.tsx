import type { World } from "@/data/worlds";

export function WorldCard({ world }: { world: World }) {
  return (
    <li className="world-card">
      <h2>{world.name}</h2>
      <p>{world.area}</p>
      <p>Coming later</p>
    </li>
  );
}