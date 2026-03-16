"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { text: "AXIOM BIOS v4.2.1 — Copyright © 2047 Axiom Systems Corp.", delay: 0 },
  { text: "CPU: AXIOM-X9 Neural Core @ 12.4GHz [64 cores detected]", delay: 300 },
  { text: "RAM: 131072MB DDR9 ECC — Testing............ OK", delay: 600 },
  { text: "STORAGE: /dev/identity 2.4TB — Mounted......... OK", delay: 900 },
  { text: "NET: Quantum uplink established @ 99.8% signal.. OK", delay: 1200 },
  { text: "SECURITY: Biometric matrix loaded.............. OK", delay: 1500 },
  { text: "KERNEL: Loading personality core v3.1.......... OK", delay: 1800 },
  { text: "MODULE: Decrypting project archive............. OK", delay: 2100 },
  { text: "MODULE: Initializing creative subsystems....... OK", delay: 2400 },
  { text: "MODULE: Calibrating aesthetic renderer......... OK", delay: 2700 },
  { text: "", delay: 3000 },
  { text: "All systems nominal. No anomalies detected.", delay: 3100 },
  { text: "", delay: 3300 },
  { text: "Welcome back, VISITOR.", delay: 3400 },
  { text: "Launching AXIOM OS Desktop...", delay: 3900 },
];

const LOADING_BAR_DURATION = 4800; // ms — how long the bar takes to fill

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const triggerExit = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onComplete, 800);
  }, [exiting, onComplete]);

  // Reveal lines one by one based on their delay
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    BOOT_LINES.forEach((_, i) => {
      const t = setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
      }, BOOT_LINES[i].delay);
      timers.push(t);
    });

    // Auto-complete after last line + buffer
    const autoComplete = setTimeout(() => {
      triggerExit();
    }, LOADING_BAR_DURATION + 600);
    timers.push(autoComplete);

    return () => timers.forEach(clearTimeout);
  }, [triggerExit]);

  // Progress bar
  useEffect(() => {
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / LOADING_BAR_DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Skip on any keypress or tap
  useEffect(() => {
    const skip = () => {
      if (skipped) return;
      setSkipped(true);
      setVisibleLines(BOOT_LINES.map((_, i) => i));
      setProgress(100);
      setTimeout(triggerExit, 300);
    };

    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [skipped, triggerExit]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: "var(--z-boot)",
            background: "var(--color-void)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            padding: "clamp(24px, 6vw, 80px)",
            fontFamily: "var(--font-mono)",
            overflow: "hidden",
          }}
        >
          {/* Top-left corner bracket */}
          <div style={{
            position: "absolute",
            top: 24,
            left: 24,
            width: 40,
            height: 40,
            borderTop: "1px solid var(--color-cyan)",
            borderLeft: "1px solid var(--color-cyan)",
            opacity: 0.5,
          }} />

          {/* Top-right corner bracket */}
          <div style={{
            position: "absolute",
            top: 24,
            right: 24,
            width: 40,
            height: 40,
            borderTop: "1px solid var(--color-cyan)",
            borderRight: "1px solid var(--color-cyan)",
            opacity: 0.5,
          }} />

          {/* AXIOM Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: "clamp(24px, 4vw, 48px)" }}
          >
            <div style={{
              fontSize: "clamp(10px, 1.2vw, 13px)",
              color: "var(--color-cyan)",
              letterSpacing: "0.3em",
              marginBottom: 8,
              opacity: 0.6,
            }}>
              AXIOM SYSTEMS CORP.
            </div>
            <div
              className="font-display"
              style={{
                fontSize: "clamp(28px, 5vw, 56px)",
                fontWeight: 900,
                color: "var(--color-cyan)",
                letterSpacing: "0.15em",
                textShadow: "0 0 40px var(--color-cyan-dim)",
              }}
            >
              AXIOM OS
            </div>
          </motion.div>

          {/* Boot lines */}
          <div style={{
            width: "100%",
            maxWidth: 680,
            marginBottom: "clamp(24px, 4vw, 40px)",
          }}>
            {BOOT_LINES.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={visibleLines.includes(i)
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -8 }
                }
                transition={{ duration: 0.2 }}
                style={{
                  fontSize: "clamp(10px, 1.3vw, 13px)",
                  lineHeight: "2",
                  color: line.text.includes("Welcome back")
                    ? "var(--color-cyan)"
                    : line.text.includes("Launching")
                    ? "var(--color-axiom)"
                    : "var(--color-grey)",
                  fontWeight: line.text.includes("Welcome back") ? 600 : 400,
                  minHeight: "1.6em",
                }}
              >
                {line.text && (
                  <span style={{ color: "var(--color-violet)", marginRight: 8 }}>
                    {line.text.includes("Welcome") || line.text.includes("All systems") || line.text.includes("Launching")
                      ? "▸"
                      : ">"}
                  </span>
                )}
                {line.text}
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ width: "100%", maxWidth: 680 }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "clamp(9px, 1vw, 11px)",
              color: "var(--color-grey)",
              letterSpacing: "0.2em",
              marginBottom: 8,
            }}>
              <span>SYSTEM INITIALIZATION</span>
              <span style={{ color: "var(--color-cyan)" }}>
                {Math.floor(progress)}%
              </span>
            </div>

            {/* Track */}
            <div style={{
              width: "100%",
              height: 2,
              background: "var(--color-void-2)",
              border: "1px solid var(--color-grey-dim)",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Fill */}
              <motion.div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: "100%",
                  width: `${progress}%`,
                  background: "var(--color-cyan)",
                  boxShadow: "0 0 12px var(--color-cyan)",
                }}
              />
            </div>
          </div>

          {/* Skip hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            transition={{ delay: 1.5, duration: 1 }}
            style={{
              position: "absolute",
              bottom: 32,
              right: 32,
              fontSize: "clamp(9px, 1vw, 11px)",
              color: "var(--color-grey)",
              letterSpacing: "0.2em",
            }}
          >
            PRESS ANY KEY TO SKIP
          </motion.div>

          {/* Bottom-left corner bracket */}
          <div style={{
            position: "absolute",
            bottom: 24,
            left: 24,
            width: 40,
            height: 40,
            borderBottom: "1px solid var(--color-cyan)",
            borderLeft: "1px solid var(--color-cyan)",
            opacity: 0.5,
          }} />

          {/* Bottom-right corner bracket */}
          <div style={{
            position: "absolute",
            bottom: 24,
            right: 24,
            width: 40,
            height: 40,
            borderBottom: "1px solid var(--color-cyan)",
            borderRight: "1px solid var(--color-cyan)",
            opacity: 0.5,
          }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}