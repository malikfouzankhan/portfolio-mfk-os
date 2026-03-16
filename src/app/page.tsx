"use client";

import { useState } from "react";
import BootSequence from "@/components/boot/BootSequence";
import SpaceBackground from "@/components/ui/SpaceBackground";
import Desktop from "@/components/desktop/Desktop";

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {/* Space background always present — visible after boot */}
      <SpaceBackground />

      {!booted && (
        <BootSequence onComplete={() => setBooted(true)} />
      )}

      {booted && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            color: "var(--color-cyan)",
            fontSize: "clamp(14px, 2vw, 20px)",
            letterSpacing: "0.3em",
          }}
        >
          <Desktop />
        </div>
      )}
    </>
  );
}