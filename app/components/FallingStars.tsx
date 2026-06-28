"use client";
import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  driftDir: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  trail: number;
  color: string;
}

export default function FallingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let stars: Star[] = [];

    const COLORS = [
      "rgba(201,168,76,",    // gold
      "rgba(232,200,122,",   // light gold
      "rgba(255,255,255,",   // white
      "rgba(154,123,53,",    // dark gold
      "rgba(200,220,255,",   // blue-white
    ];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createStar = (fromTop = false): Star => ({
      x: Math.random() * canvas.width,
      y: fromTop ? -10 : Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 1.8 + 0.6,
      drift: 0,
      driftDir: Math.random() > 0.5 ? 1 : -1,
      driftAmp: Math.random() * 60 + 20,
      driftFreq: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.7 + 0.3,
      trail: Math.random() * 15 + 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const init = () => {
      resize();
      stars = Array.from({ length: 90 }, () => createStar(false));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        // Zigzag drift
        s.phase += s.driftFreq;
        const xOffset = Math.sin(s.phase) * s.driftAmp * 0.01 * s.driftDir;
        s.x += xOffset;
        s.y += s.speed;

        // Draw trail
        const gradient = ctx.createLinearGradient(s.x, s.y - s.trail, s.x, s.y);
        gradient.addColorStop(0, `${s.color}0)`);
        gradient.addColorStop(1, `${s.color}${s.opacity})`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y - s.trail);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = s.size;
        ctx.stroke();

        // Glow dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 1.2, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3);
        glow.addColorStop(0, `${s.color}${s.opacity})`);
        glow.addColorStop(1, `${s.color}0)`);
        ctx.fillStyle = glow;
        ctx.fill();

        // Reset when off screen
        if (s.y > canvas.height + 20) {
          Object.assign(s, createStar(true));
        }
      }

      animId = requestAnimationFrame(draw);
    };

    init();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0, left: 0,
        width: "100%", height: "100%",
        pointerEvents: "none",
        zIndex: 3,
      }}
    />
  );
}
