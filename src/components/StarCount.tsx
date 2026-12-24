"use client";

import { useEffect, useState } from "react";
import { countStars } from "@/lib/progress";

// Shows nothing unless a child was handed the device.
export function StarCount() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    countStars().then(setStars, () => setStars(null));
  }, []);

  if (stars === null) return null;
  return <p className="stars">⭐ {stars} stars</p>;
}
