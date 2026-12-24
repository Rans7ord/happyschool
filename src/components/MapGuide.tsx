"use client";

import { useEffect, useState } from "react";
import { playingLook } from "@/lib/progress";
import { Ananse } from "./Ananse";
import { CompanionArt, type Look } from "./CompanionArt";

// The child's companion beside Ananse. Visitors in the preview see Ananse only.
export function MapGuide() {
  const [friend, setFriend] = useState<(Look & { species: string }) | null>(null);

  useEffect(() => {
    playingLook().then(setFriend, () => setFriend(null));
  }, []);

  return (
    <div className="map-guide">
      <Ananse className="map-ananse" />
      {friend && <CompanionArt species={friend.species} look={friend} />}
    </div>
  );
}
