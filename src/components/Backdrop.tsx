"use client";

import { useEffect, useRef } from "react";

// 3D starfield and floor grid on a plain 2D canvas. Scrolling flies the camera forward.
// It draws only while the page scrolls or the mouse moves, so it costs nothing at rest.
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 768 ? 70 : 170;
    const DEPTH = 1000;
    const stars = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * DEPTH,
      color: Math.random() > 0.8 ? "227,168,87" : "237,234,227",
    }));

    let w = 0, h = 0, frame = 0, travel = 0, tx = 0, ty = 0, x = 0, y = 0;

    const resize = () => {
      // faint dots and hairlines look the same at one canvas pixel per CSS pixel
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      draw();
    };

    function draw() {
      const cx = w / 2 + x * 40;
      const cy = h / 2 + y * 30;
      ctx!.clearRect(0, 0, w, h);

      // floor grid receding to the horizon
      ctx!.lineWidth = 1;
      for (let i = 0; i < 14; i++) {
        const z = ((((i * 80 - travel) % 1120) + 1120) % 1120) + 60;
        const gy = cy + 60000 / z;
        if (gy > h) continue;
        ctx!.strokeStyle = `rgba(237,234,227,${0.09 * (1 - z / 1180)})`;
        ctx!.beginPath();
        ctx!.moveTo(0, gy);
        ctx!.lineTo(w, gy);
        ctx!.stroke();
      }
      ctx!.strokeStyle = "rgba(237,234,227,0.035)";
      ctx!.beginPath();
      for (let i = -12; i <= 12; i++) {
        ctx!.moveTo(cx + i * 12, cy + 50);
        ctx!.lineTo(cx + i * 240, h + 200);
      }
      ctx!.stroke();

      for (const star of stars) {
        const z = ((((star.z - travel) % DEPTH) + DEPTH) % DEPTH) + 40;
        const scale = 320 / z;
        const sx = cx + star.x * scale;
        const sy = cy + star.y * scale;
        if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
        ctx!.fillStyle = `rgba(${star.color},${Math.min(0.5, 1 - z / DEPTH)})`;
        ctx!.beginPath();
        ctx!.arc(sx, sy, Math.min(2.6, scale * 1.1), 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    // ease towards the scroll position and the mouse, then stop
    const tick = () => {
      const goal = window.scrollY * 0.9;
      travel += (goal - travel) * 0.08;
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      draw();
      const moving = Math.abs(goal - travel) > 0.5 || Math.abs(tx - x) + Math.abs(ty - y) > 0.003;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / w - 0.5;
      ty = e.clientY / h - 0.5;
      wake();
    };

    travel = still ? 0 : window.scrollY * 0.9;
    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("scroll", wake, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
