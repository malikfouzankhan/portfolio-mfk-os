"use client";

import { useEffect, useState } from "react";

const STATS = [
      { label: "YEARS_ACTIVE", value: "3+" },
      { label: "PROJECTS_SHIPPED", value: "5+" },
      { label: "CUPS_OF_COFFEE", value: "∞" },
      // { label: 'BUGS_CREATED',   value: '[REDACTED]' },
];

const CLEARANCE_LEVELS = [
      "INITIATED",
      "OPERATIVE",
      "SPECIALIST",
      "SENIOR",
      "LEAD",
];

export default function AboutWindow() {
      const [bootLines, setBootLines] = useState<string[]>([]);
      const [clearance, setClearance] = useState(0);

      const lines = [
            "> LOADING PERSONNEL_FILE.exe...",
            "> DECRYPTING BIOMETRIC SIGNATURE...",
            "> IDENTITY CONFIRMED: Malik Fouzan Khan",
            "> CLEARANCE LEVEL: SPECIALIST",
            "> FILE ACCESS GRANTED.",
      ];

      useEffect(() => {
            let i = 0;
            const id = setInterval(() => {
                  setBootLines((prev) => [...prev, lines[i]]);
                  i++;
                  if (i >= lines.length) clearInterval(id);
            }, 180);
            return () => clearInterval(id);
      }, []);

      useEffect(() => {
            const id = setInterval(() => {
                  setClearance((c) =>
                        c < CLEARANCE_LEVELS.length - 1 ? c + 1 : c,
                  );
            }, 400);
            return () => clearInterval(id);
      }, []);

      return (
            <div
                  className="h-full flex flex-col md:flex-row overflow-hidden gap-6 mt-5"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
            >
                  {/* Left panel — photo + stats */}
                  <div
                        className="min-w-fit md:w-56 shrink-0 flex flex-col items-center gap-4 p-6"
                        style={{
                              borderRight: "1px solid rgba(0,240,255,0.12)",
                              background: "rgba(0,240,255,0.02)",
                        }}
                  >
                        {/* Hexagonal avatar */}
                        <div className="relative mt-2">
                              <svg
                                    width="110"
                                    height="126"
                                    viewBox="0 0 110 126"
                              >
                                    <defs>
                                          <clipPath id="hex-clip">
                                                <polygon points="55,3 107,30 107,96 55,123 3,96 3,30" />
                                          </clipPath>
                                    </defs>

                                    <polygon
                                          points="55,3 107,30 107,96 55,123 3,96 3,30"
                                          fill="none"
                                          stroke="#00f0ff"
                                          strokeWidth="1.5"
                                          opacity="0.7"
                                    />

                                    <rect
                                          x="3"
                                          y="3"
                                          width="104"
                                          height="120"
                                          fill="rgba(0,240,255,0.06)"
                                          clipPath="url(#hex-clip)"
                                    />

                                    {/* <text
                                          x="55"
                                          y="68"
                                          textAnchor="middle"
                                          fill="#00f0ff"
                                          fontSize="36"
                                          opacity="0.4"
                                    >
                                          👤
                                    </text> */}
                                    <image
                                          href="/profile-photo.jpeg"
                                          clipPath="url(#hex-clip)"
                                          width="104"
                                          height="120"
                                    />

                                    {[...Array(12)].map((_, i) => (
                                          <line
                                                key={i}
                                                x1="3"
                                                y1={10 + i * 9}
                                                x2="107"
                                                y2={10 + i * 9}
                                                stroke="#00f0ff"
                                                strokeWidth="0.3"
                                                opacity="0.08"
                                                clipPath="url(#hex-clip)"
                                          />
                                    ))}
                              </svg>

                              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-cyan-400 opacity-60" />
                              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-400 opacity-60" />
                              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-400 opacity-60" />
                              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyan-400 opacity-60" />
                        </div>

                        {/* Name + title */}
                        <div className="text-center">
                              <p
                                    style={{
                                          fontFamily: "var(--font-orbitron)",
                                          fontSize: "13px",
                                          color: "#e8eaf0",
                                          letterSpacing: "0.1em",
                                    }}
                              >
                                    MALIK FOUZAN KHAN
                              </p>
                              <p
                                    style={{
                                          fontSize: "10px",
                                          color: "#7b2fff",
                                          marginTop: "4px",
                                          fontWeight: "bold"
                                    }}
                              >
                                    Software Engineer
                              </p>
                        </div>

                        {/* Clearance badge */}
                        <div
                              className="w-full text-center py-1 rounded"
                              style={{
                                    border: "1px solid rgba(0,240,255,0.25)",
                                    fontSize: "9px",
                                    color: "#00f0ff",
                                    letterSpacing: "0.15em",
                              }}
                        >
                              {CLEARANCE_LEVELS[clearance]}
                        </div>

                        {/* Stats */}
                        <div className="w-full flex flex-col gap-2 mt-2">
                              {STATS.map((s) => (
                                    <div
                                          key={s.label}
                                          className="flex justify-between items-center"
                                    >
                                          <span
                                                style={{
                                                      fontSize: "9px",
                                                      color: "#8899aa",
                                                      paddingInline: "0.5rem",
                                                      fontWeight: "bold"
                                                }}
                                          >
                                                {s.label}
                                          </span>
                                          <span
                                                style={{
                                                      fontSize: "10px",
                                                      color: "#00f0ff",
                                                }}
                                          >
                                                {s.value}
                                          </span>
                                    </div>
                              ))}
                        </div>

                        {/* Location */}
                        <div
                              className="w-full mt-auto pt-4"
                              style={{
                                    borderTop: "1px solid rgba(0,240,255,0.1)",
                                    fontSize: "10px",
                                    color: "#8899aa",
                                    paddingInline: "0.5rem",
                                    fontWeight: "bold"
                              }}
                        >
                              <br />
                              <p>📍 Hyderabad, IN</p>
                              <br />
                              <p>🌐 Open for Hire</p>
                        </div>
                  </div>

                  {/* Right panel */}
                  <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                        {/* Boot terminal */}
                        <div
                              className="rounded p-3"
                              style={{
                                    background: "rgba(0,0,0,0.4)",
                                    border: "1px solid rgba(0,240,255,0.12)",
                                    fontSize: "11px",
                                    color: "#00f0ff",
                                    marginTop: "0.5rem"
                              }}
                        >
                              {bootLines.map((l, i) => (
                                    <p
                                          key={i}
                                          style={{
                                                opacity:
                                                      i === bootLines.length - 1
                                                            ? 1
                                                            : 0.6,
                                          }}
                                    >
                                          {l}
                                    </p>
                              ))}
                              {bootLines.length < lines.length && (
                                    <span className="animate-pulse">▋</span>
                              )}
                        </div>

                        {/* About */}
                        <section>
                              <h3
                                    style={{
                                          fontFamily: "var(--font-orbitron)",
                                          fontSize: "10px",
                                          color: "#00f0ff",
                                          letterSpacing: "0.2em",
                                          marginBottom: "12px",
                                    }}
                              >
                                    // OPERATIVE PROFILE
                              </h3>

                              <p
                                    style={{
                                          fontSize: "12px",
                                          color: "#c8cad4",
                                          lineHeight: "1.8",
                                          fontWeight: "bold"
                                    }}
                              >
                                    Software Engineer with 3+ years building
                                    products that scale.
                              </p>

                              <p
                                    style={{
                                          fontSize: "12px",
                                          color: "#c8cad4",
                                          lineHeight: "1.8",
                                          marginTop: "10px",
                                          fontWeight: "bold"
                                    }}
                              >
                                    I specialise in React/Next.js frontends,
                                    Node.js backends, and the
                                    increasingly blurry territory between
                                    product engineering and DevOps.
                              </p>
                        </section>

                        {/* Focus */}
                        <section>
                              <h3
                                    style={{
                                          fontFamily: "var(--font-orbitron)",
                                          fontSize: "10px",
                                          color: "#7b2fff",
                                          letterSpacing: "0.2em",
                                          marginBottom: "12px",
                                    }}
                              >
                                    // CURRENT FOCUS
                              </h3>

                              <div className="flex flex-wrap gap-2">
                                    {[
                                          "AI-integrated tooling",
                                          "Real-time systems",
                                          "Developer experience",
                                          "Open source",
                                    ].map((tag) => (
                                          <span
                                                key={tag}
                                                className="rounded text-xs"
                                                style={{
                                                      border: "2px solid rgba(123,47,255,0.3)",
                                                      color: "#7b2fff",
                                                      background:
                                                            "rgba(123,47,255,0.06)",
                                                      padding: "2px",
                                                      marginBottom: "0.5rem"
                                                }}
                                          >
                                                {tag}
                                          </span>
                                    ))}
                              </div>
                        </section>
                  </div>
            </div>
      );
}
