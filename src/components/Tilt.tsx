"use client";

import { useEffect } from "react";

// One listener for every .tilt card: a light 3D hover effect for mouse users.
export default function Tilt() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let current: HTMLElement | null = null;
    const reset = () => {
      if (current) current.style.transform = "";
      current = null;
    };
    const move = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(".tilt");
      if (card !== current) reset();
      if (!card) return;
      current = card;
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);
  return null;
}
