"use client";
import { useEffect, useRef, useState } from "react";
import "./footer.css";

/** Giant VenueVista wordmark: letters rise in once, shimmer slowly, and thicken near the cursor. */
export default function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    const fine = matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r0 = el.getBoundingClientRect();
        if (e.clientY < r0.top - 160 || e.clientY > r0.bottom + 160) return;
        letters.forEach((l) => {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          l.style.fontVariationSettings = `"wght" ${Math.round(560 + 280 * Math.max(0, 1 - d / 260))}`;
        });
      });
    };
    if (fine) window.addEventListener("pointermove", move);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div ref={box} className={`wm${on ? " on" : ""}`} aria-hidden="true">
      {"VenueVista".split("").map((c, i) => (
        <span key={i} data-w style={{ "--i": i } as React.CSSProperties}>{c}</span>
      ))}
    </div>
  );
}
