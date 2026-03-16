"use client";

import { useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
  twinkle: boolean;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface Asteroid {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  vertices: { x: number; y: number }[];
}

interface Ship {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  opacity: number;
  phase: "idle" | "entering" | "cruising" | "exiting";
  targetOpacity: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STAR_COLORS = ["#ffffff", "#ffffff", "#ffffff", "#00f0ff", "#7b2fff"];
const FRAME_INTERVAL = 1000 / 30; // 30fps cap

// ─── Helpers ──────────────────────────────────────────────────────────────────

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function generateAsteroidVertices(radius: number) {
  const count = Math.floor(randomBetween(7, 11));
  const vertices: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = radius * randomBetween(0.7, 1.3);
    vertices.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r });
  }
  return vertices;
}

function createStars(count: number, speedRange: [number, number], radiusRange: [number, number], opacityRange: [number, number], w: number, h: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: randomBetween(0, w),
    y: randomBetween(0, h),
    radius: randomBetween(...radiusRange),
    opacity: randomBetween(...opacityRange),
    speed: randomBetween(...speedRange),
    twinkle: Math.random() < 0.1,
    twinkleSpeed: randomBetween(0.02, 0.05),
    twinkleOffset: randomBetween(0, Math.PI * 2),
    color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
  }));
}

function createAsteroid(w: number, h: number): Asteroid {
  const radius = randomBetween(8, 28);
  return {
    x: randomBetween(0, w),
    y: randomBetween(0, h),
    radius,
    speedX: randomBetween(-0.18, -0.08),
    speedY: randomBetween(-0.03, 0.03),
    rotation: randomBetween(0, Math.PI * 2),
    rotationSpeed: randomBetween(0.001, 0.004),
    opacity: randomBetween(0.2, 0.45),
    vertices: generateAsteroidVertices(radius),
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect reduced motion
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.innerWidth < 768;

    // ── Particle counts ──
    const FAR_COUNT  = isMobile ? 60  : 120;
    const MID_COUNT  = isMobile ? 30  : 60;
    const NEAR_COUNT = isMobile ? 10  : 20;
    const AST_COUNT  = isMobile ? 2   : 5;
    const SHIP_ENABLED = !isMobile;

    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width  = w;
      canvas.height = h;
    };
    resize();

    // ── Init particles ──
    let farStars  = createStars(FAR_COUNT,  [0.02, 0.04], [0.4, 0.9],  [0.2, 0.4], w, h);
    let midStars  = createStars(MID_COUNT,  [0.05, 0.09], [0.8, 1.4],  [0.4, 0.6], w, h);
    let nearStars = createStars(NEAR_COUNT, [0.10, 0.14], [1.4, 2.4],  [0.7, 1.0], w, h);
    let asteroids = Array.from({ length: AST_COUNT }, () => createAsteroid(w, h));

    // ── Ship state ──
    let ship: Ship = {
      x: w + 60,
      y: h / 2,
      speedX: 0,
      speedY: 0,
      opacity: 0,
      phase: "idle",
      targetOpacity: 0,
    };
    let shipTimer = 0;
    let nextShipIn = randomBetween(15000, 30000); // ms

    // ── Animation loop ──
    let lastFrame = 0;
    let elapsed   = 0;
    let raf: number;

    const drawStar = (star: Star, tick: number) => {
      let op = star.opacity;
      if (star.twinkle) {
        op = op * (0.6 + 0.4 * Math.sin(tick * star.twinkleSpeed + star.twinkleOffset));
      }
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, op));
      ctx.fill();
    };

    const drawAsteroid = (ast: Asteroid) => {
      if (ast.vertices.length < 3) return;
      ctx.save();
      ctx.translate(ast.x, ast.y);
      ctx.rotate(ast.rotation);
      ctx.beginPath();
      ctx.moveTo(ast.vertices[0].x, ast.vertices[0].y);
      for (let i = 1; i < ast.vertices.length; i++) {
        ctx.lineTo(ast.vertices[i].x, ast.vertices[i].y);
      }
      ctx.closePath();
      ctx.strokeStyle = "#8899aa";
      ctx.globalAlpha = ast.opacity;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    };

    const drawShip = (s: Ship) => {
      if (s.opacity <= 0.01) return;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.globalAlpha = s.opacity;

      // Fuselage
      ctx.beginPath();
      ctx.moveTo(22, 0);        // nose
      ctx.lineTo(-18, -7);      // top-left wing root
      ctx.lineTo(-12, 0);       // tail center notch
      ctx.lineTo(-18, 7);       // bottom-left wing root
      ctx.closePath();
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Wing swept lines
      ctx.beginPath();
      ctx.moveTo(-18, -7);
      ctx.lineTo(-28, -16);     // left wing tip
      ctx.lineTo(-20, 0);
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 0.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-18, 7);
      ctx.lineTo(-28, 16);      // right wing tip
      ctx.lineTo(-20, 0);
      ctx.stroke();

      // Engine glow
      const glow = ctx.createRadialGradient(-14, 0, 0, -14, 0, 6);
      glow.addColorStop(0, "rgba(0, 240, 255, 0.9)");
      glow.addColorStop(1, "rgba(0, 240, 255, 0)");
      ctx.beginPath();
      ctx.arc(-14, 0, 6, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      ctx.restore();
    };

    const updateStars = (stars: Star[]) => {
      stars.forEach((s) => {
        s.x -= s.speed;
        if (s.x < -s.radius) s.x = w + s.radius;
      });
    };

    const updateAsteroids = () => {
      asteroids.forEach((ast) => {
        ast.x += ast.speedX;
        ast.y += ast.speedY;
        ast.rotation += ast.rotationSpeed;
        if (ast.x < -50) {
          ast.x = w + 50;
          ast.y = randomBetween(0, h);
        }
        if (ast.y < -50) ast.y = h + 50;
        if (ast.y > h + 50) ast.y = -50;
      });
    };

    const updateShip = (delta: number) => {
      if (!SHIP_ENABLED) return;

      if (ship.phase === "idle") {
        shipTimer += delta;
        if (shipTimer >= nextShipIn) {
          // Launch ship
          ship.x = w + 60;
          ship.y = randomBetween(h * 0.15, h * 0.8);
          ship.speedX = randomBetween(-0.5, -0.35);
          ship.speedY = randomBetween(-0.015, 0.015);
          ship.opacity = 0;
          ship.targetOpacity = 0.5;
          ship.phase = "entering";
          shipTimer = 0;
          nextShipIn = randomBetween(25000, 45000);
        }
        return;
      }

      // Fade in
      if (ship.phase === "entering") {
        ship.opacity += 0.008;
        if (ship.opacity >= ship.targetOpacity) {
          ship.opacity = ship.targetOpacity;
          ship.phase = "cruising";
        }
      }

      // Start fading out when near left edge
      if (ship.phase === "cruising" && ship.x < w * 0.15) {
        ship.phase = "exiting";
      }

      // Fade out
      if (ship.phase === "exiting") {
        ship.opacity -= 0.006;
        if (ship.opacity <= 0) {
          ship.opacity = 0;
          ship.phase = "idle";
        }
      }

      ship.x += ship.speedX;
      ship.y += ship.speedY;
    };

    const tick = (timestamp: number) => {
      const delta = timestamp - lastFrame;
      if (delta < FRAME_INTERVAL) {
        raf = requestAnimationFrame(tick);
        return;
      }
      elapsed += delta;
      lastFrame = timestamp;

      // Clear
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      if (prefersReduced) {
        // Static snapshot — just draw stars, no movement
        [...farStars, ...midStars, ...nearStars].forEach((s) => drawStar(s, 0));
        raf = requestAnimationFrame(tick);
        return;
      }

      // Update
      updateStars(farStars);
      updateStars(midStars);
      updateStars(nearStars);
      updateAsteroids();
      updateShip(delta);

      // Draw — back to front
      farStars.forEach((s)  => drawStar(s, elapsed));
      midStars.forEach((s)  => drawStar(s, elapsed));
      nearStars.forEach((s) => drawStar(s, elapsed));
      asteroids.forEach(drawAsteroid);
      drawShip(ship);

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    // Resize handler
    const observer = new ResizeObserver(() => {
      resize();
      // Redistribute stars on resize
      farStars  = createStars(FAR_COUNT,  [0.02, 0.04], [0.4, 0.9],  [0.2, 0.4], w, h);
      midStars  = createStars(MID_COUNT,  [0.05, 0.09], [0.8, 1.4],  [0.4, 0.6], w, h);
      nearStars = createStars(NEAR_COUNT, [0.10, 0.14], [1.4, 2.4],  [0.7, 1.0], w, h);
    });
    observer.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Nebula blobs — CSS layer */}
      <div className="nebula-blob nebula-a" />
      <div className="nebula-blob nebula-b" />
      <div className="nebula-blob nebula-c" />

      {/* Canvas layer */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: "var(--z-background)",
          pointerEvents: "none",
          display: "block",
        }}
      />
    </>
  );
}