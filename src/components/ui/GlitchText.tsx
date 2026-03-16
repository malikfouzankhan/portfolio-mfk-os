"use client";

import { useEffect, useState } from "react";

const GLITCH_CHARS = "!@#$%^&*<>[]{}|/\\~`±§";

interface GlitchTextProps {
      text: string;
      className?: string;
      speed?: number; // ms per character reveal
      glitchIntensity?: number; // 0–1
}

export default function GlitchText({
      text,
      className = "",
      speed = 40,
      glitchIntensity = 0.3,
}: GlitchTextProps) {
      const [displayed, setDisplayed] = useState("");
      const [done, setDone] = useState(false);

      useEffect(() => {
            let current = 0;
            setDisplayed("");
            setDone(false);

            const interval = setInterval(() => {
                  if (current >= text.length) {
                        setDisplayed(text);
                        setDone(true);
                        clearInterval(interval);
                        return;
                  }

                  // Build the string: revealed chars + glitch char for current + placeholder for rest
                  const revealed = text.slice(0, current);
                  const glitchChar =
                        Math.random() < glitchIntensity
                              ? GLITCH_CHARS[
                                      Math.floor(
                                            Math.random() * GLITCH_CHARS.length,
                                      )
                                ]
                              : text[current];
                  const rest = text.slice(current + 1).replace(/./g, " ");

                  setDisplayed(revealed + glitchChar + rest);
                  current++;
            }, speed);

            return () => clearInterval(interval);
      }, [text, speed, glitchIntensity]);

      return (
            <span
                  className={className}
                  style={{ fontFamily: "var(--font-mono)" }}
                  aria-label={text}
            >
                  {displayed}
                  {!done && (
                        <span
                              style={{
                                    display: "inline-block",
                                    width: "0.6em",
                                    height: "1em",
                                    background: "var(--color-cyan)",
                                    marginLeft: "2px",
                                    verticalAlign: "text-bottom",
                                    animation: "blink 0.7s step-end infinite",
                              }}
                        />
                  )}
            </span>
      );
}
