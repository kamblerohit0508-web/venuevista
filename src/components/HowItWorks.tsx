"use client";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import "./explore.css";

const STEPS = [
  { t: "Discover", p: "Browse by occasion or city, or let the filters do the narrowing." },
  { t: "Compare", p: "See capacity, starting price and a live estimate for your guest count side by side." },
  { t: "Enquire", p: "Send your date and guest count. The venue replies with availability and a final quote." },
];

export default function HowItWorks() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    let ticking = false;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", String(p));
      items.forEach((s, i) => s.classList.toggle("on", p >= i / items.length + 0.05));
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="how" className="section band">
      <div className="wrap how">
        <Reveal><div className="head"><h2>From idea to enquiry in three steps.</h2><p>No accounts, no payment. Just the venue, the date and a reply from the team.</p></div></Reveal>
        <div className="steps" ref={wrap}>
          <div className="fill" />
          {STEPS.map((s) => (
            <div key={s.t} className="step"><h3>{s.t}</h3><p>{s.p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
