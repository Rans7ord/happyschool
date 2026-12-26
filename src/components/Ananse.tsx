"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Pose =
  | "idle" | "wink" | "wave" | "think" | "celebrate" | "sad" | "surprised" | "read";

export function Ananse({ className = "", pose = "idle" }: { className?: string; pose?: Pose }) {
  const [blinking, setBlinking] = useState(false);

  // Blink every few seconds, only while idle and if motion is welcome.
  useEffect(() => {
    if (pose !== "idle") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = (closed: boolean) => {
      timer = setTimeout(
        () => {
          setBlinking(!closed);
          schedule(!closed);
        },
        closed ? 160 : 2500 + Math.random() * 3000,
      );
    };
    schedule(false);
    return () => {
      clearTimeout(timer);
      setBlinking(false);
    };
  }, [pose]);

  // Both idle frames stay loaded, so a blink never flickers.
  const frames = pose === "idle" ? ["idle", "blink"] : [pose];
  const shown = pose === "idle" && blinking ? "blink" : pose;

  return (
    <span className={`ananse ${className}`} role="img" aria-label="Ananse the spider">
      {frames.map((frame) => (
        <Image
          key={frame}
          src={`/ananse/${frame}.webp`}
          alt=""
          width={460}
          height={480}
          loading="eager"
          style={{ opacity: frame === shown ? 1 : 0 }}
        />
      ))}
    </span>
  );
}
