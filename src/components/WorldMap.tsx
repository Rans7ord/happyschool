import Image from "next/image";
import { worlds } from "@/data/worlds";
import styles from "./WorldMap.module.css";

export function WorldMap() {
  return (
    <div className={styles.map}>
      {/* The glowing path that joins the islands. */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M22 18 C50 5 70 8 77 22 S50 40 50 50 S15 62 23 77 S60 92 77 80" />
      </svg>
      <ul>
        {worlds.map((world, i) => (
          <li key={world.id} style={{ animationDelay: `${i * 0.5}s` }}>
            <Image src={`/worlds/${world.id}.webp`} alt="" width={320} height={300} loading="eager" />
            <span>{world.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
