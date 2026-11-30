"use client";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import type { Venue } from "@/lib/venues";
import "./explore.css";
import "./trust.css";

const QUOTES = [
  { q: "We compared three halls in one evening and sent one enquiry. Done.", n: "Ananya R.", w: "Wedding in Pune", i: "AR" },
  { q: "The estimate was within a few thousand of the final quote.", n: "Kabir S.", w: "Offsite in Bengaluru", i: "KS" },
  { q: "Filtering by guests saved us hours of phone calls.", n: "Meera T.", w: "Birthday in Mumbai", i: "MT" },
];

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.textContent = to.toFixed(decimals);
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - t0) / 1200, 1);
        el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    el.textContent = (0).toFixed(decimals);
    io.observe(el);
    return () => io.disconnect();
  }, [to, decimals]);
  return <b ref={ref}>{to.toFixed(decimals)}</b>;
}

export default function Trust({ venues }: { venues: Venue[] }) {
  const cities = new Set(venues.map((v) => v.city)).size;
  const avg = venues.length ? venues.reduce((s, v) => s + v.rating, 0) / venues.length : 0;
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="stats">
          <div><CountUp to={venues.length} /><span>curated venues</span></div>
          <div><CountUp to={cities} /><span>cities</span></div>
          <div><CountUp to={avg} decimals={1} /><span>average rating</span></div>
        </Reveal>
        <div className="tq-grid">
          {QUOTES.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.1} className="h-full">
              <figure className="tq h-full">
                <span className="tq-mark" aria-hidden="true">“</span>
                <blockquote>{t.q}</blockquote>
                <figcaption>
                  <span className="tq-av" aria-hidden="true">{t.i}</span>
                  <span className="tq-who"><b>{t.n}</b><small>{t.w}</small></span>
                  <span className="tq-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="note">Venue figures come from our database. Names and quotes are sample content for this prototype.</p>
      </div>
    </section>
  );
}
