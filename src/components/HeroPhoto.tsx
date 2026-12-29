"use client";

import { useEffect, useRef } from "react";

/**
 * The photo standing in front of an arch, fading into the page at the bottom.
 * The photo stays still; only the code chips float and drift with the cursor, each at its own depth.
 */
export default function HeroPhoto({ name }: { name: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, toX = 0, toY = 0, frame = 0, visible = true;

    const tick = () => {
      x += (toX - x) * 0.08;
      y += (toY - y) * 0.08;
      // written straight to the chips layer, so the rest of the page is not restyled every frame
      chips.current!.style.transform = `rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg)`;
      // stop once it has settled, so nothing runs while the mouse is still
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const follow = (event: PointerEvent) => {
      if (still || !visible) return;
      const box = el.getBoundingClientRect();
      toX = Math.max(-1, Math.min(1, (event.clientX - box.x - box.width / 2) / (window.innerWidth / 2)));
      toY = Math.max(-1, Math.min(1, (event.clientY - box.y - box.height / 2) / (window.innerHeight / 2)));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      el.classList.toggle("off", !visible); // pauses the CSS animations
    });
    observer.observe(el);
    window.addEventListener("pointermove", follow, { passive: true });

    return () => {
      window.removeEventListener("pointermove", follow);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} className="stage">
      <div className="stage-figure">
        <div className="stage-line" />
        <div className="stage-arch" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="stage-me" src="/me-960.webp" srcSet="/me-480.webp 480w, /me-960.webp 960w, /me-4k.webp 1881w" sizes="(min-width: 40rem) 18rem, 14rem" alt={name} width={1881} height={3840} fetchPriority="high" />
      </div>
      <div ref={chips} className="chips" aria-hidden="true">
        <span className="chip chip-tag">{"</>"}</span>
        <span className="chip chip-braces">{"{ }"}</span>
        <span className="chip chip-react">React</span>
        <span className="chip chip-cpp">C++</span>
      </div>
    </div>
  );
}
