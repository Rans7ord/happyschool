import styles from "./Forest.module.css";

// Layers from TBWorks' forest pack; its licence is in public/forest.
const layers = ["sky", "clouds", "far", "trees", "ground", "bushes"];

export function Forest() {
  return (
    <div className={styles.forest} aria-hidden="true">
      {layers.map((name) => (
        <div key={name} className={styles[name]} style={{ backgroundImage: `url(/forest/${name}.webp)` }} />
      ))}
    </div>
  );
}
