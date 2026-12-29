"use client";

import { useEffect, useRef } from "react";

// 3D scroll-in transitions and the progress bar. Content stays visible if JavaScript fails.
export default function Motion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });

    let observer: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) {
              target.classList.remove("pre");
              observer?.unobserve(target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of document.querySelectorAll<HTMLElement>(".reveal")) {
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        const index = Array.prototype.indexOf.call(el.parentElement!.children, el);
        el.style.setProperty("--delay", `${(index % 3) * 110}ms`);
        el.classList.add("pre");
        observer.observe(el);
      }
    }

    return () => {
      window.removeEventListener("scroll", progress);
      observer?.disconnect();
    };
  }, []);

  return <div ref={bar} aria-hidden className="progress" />;
}
