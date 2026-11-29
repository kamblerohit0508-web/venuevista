"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "./ring.css";

const PLACES = [
  ["the-garden-pavilion", "The Garden Pavilion", "Pune"],
  ["the-heritage-palace", "The Heritage Palace", "Hyderabad"],
  ["the-glasshouse", "The Glasshouse", "Bengaluru"],
  ["the-royal-terrace", "The Royal Terrace", "Mumbai"],
  ["the-urban-loft", "The Urban Loft", "Delhi"],
  ["the-grand-courtyard", "The Grand Courtyard", "Delhi"],
  ["the-seafront-lawn", "The Seafront Lawn", "Mumbai"],
  ["the-orchard-house", "The Orchard House", "Pune"],
  ["the-summit-hall", "The Summit Hall", "Bengaluru"],
  ["the-lakeview-terrace", "The Lakeview Terrace", "Hyderabad"],
  ["the-farmhouse-lawns", "The Farmhouse Lawns", "Delhi"],
  ["the-skyline-lounge", "The Skyline Lounge", "Mumbai"],
] as const;

export default function PhotoRing() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-c]"));
    const n = cards.length;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = matchMedia("(hover: hover)").matches;
    const push = cards.map(() => ({ x: 0, y: 0 }));
    const ptr = { x: -9999, y: -9999, on: false };
    let ang = 0, speed = 1, raf = 0, last = performance.now(), visible = true;

    const frame = (now: number) => {
      const dt = Math.min(50, now - last) / 1000; last = now;
      speed += ((ptr.on ? 0.25 : 1) - speed) * 0.06; // slows while the cursor is near the ring
      if (!calm) ang += dt * 0.12 * speed;
      const W = el.clientWidth, H = el.clientHeight, rx = W * 0.4, ry = H * 0.34, cx = W / 2, cy = H / 2;
      cards.forEach((c, i) => {
        const a = ang + (i / n) * Math.PI * 2, s = Math.sin(a), x = cx + Math.cos(a) * rx, y = cy + s * ry;
        const depth = (s + 1) / 2, scale = 0.74 + 0.34 * depth;
        let tx = 0, ty = 0;
        if (ptr.on && hover) {
          const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy) || 1;
          if (d < 150) { const f = (150 - d) / 150; tx = (dx / d) * f * 60; ty = (dy / d) * f * 60; }
        }
        push[i].x += (tx - push[i].x) * 0.12; push[i].y += (ty - push[i].y) * 0.12;
        c.style.transform = `translate3d(${x + push[i].x}px, ${y + push[i].y}px, 0) translate(-50%, -50%) rotate(${Math.sin(a * 1.5 + i) * 6}deg) scale(${scale})`;
        c.style.zIndex = String(Math.round(depth * 100));
        c.style.opacity = String(0.6 + 0.4 * depth);
      });
      if (!calm && visible) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
      ptr.on = ptr.x > -80 && ptr.y > -80 && ptr.x < r.width + 80 && ptr.y < r.height + 80;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; cancelAnimationFrame(raf);
      if (visible && !calm) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);
    frame(performance.now());
    const onResize = () => frame(performance.now());
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", onResize); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <div ref={box} className="ring">
      {PLACES.map(([slug, name, city]) => (
        <Link key={slug} data-c href={`/venues/${slug}`} className="ring-card" aria-label={`${name}, ${city}`}>
          <Image src={`/venues/${slug}.jpg`} alt="" fill sizes="180px" className="object-cover" />
          <span className="ring-cap">{name}<small>{city}</small></span>
        </Link>
      ))}
    </div>
  );
}
