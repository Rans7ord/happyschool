import Image from "next/image";
import { worlds } from "@/data/worlds";
import styles from "./WorldMap.module.css";

export function WorldMap() {
  return (
    <div className={styles.map}>
      {/* The glowing path that joins the islands, one for each layout. */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.tall} d="M25 18 H75 L50 50 L25 82 H75" />
        <path className={styles.wide} d="M12 30 L31 70 L50 30 L69 70 L88 30" />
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
