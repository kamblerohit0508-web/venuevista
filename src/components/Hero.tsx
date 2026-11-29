"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { EVENT_TYPES, CITIES } from "@/lib/venues";
import "./visuals.css";
import "./photos.css";

const SHOW_LIGHTS = false; // set to true to bring back the twinkling lights over the arch

export default function Hero() {
  const router = useRouter();
  const px = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = false;
    const f = () => {
      if (px.current && window.scrollY < window.innerHeight) px.current.style.transform = `translateY(${window.scrollY * 0.08}px)`;
      t = false;
    };
    const on = () => { if (!t) { t = true; requestAnimationFrame(f); } };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const p = new URLSearchParams();
    for (const k of ["event", "city", "guests", "budget"]) {
      const v = String(d.get(k) ?? "");
      if (v && v !== "0") p.set(k, v);
    }
    const q = p.toString();
    router.push(`/${q ? `?${q}` : ""}#explore`, { scroll: true });
  }

  return (
    <header className="page-top overflow-hidden pb-14 md:pt-[128px]">
      <div className="wrap grid items-center gap-9 md:grid-cols-[1.1fr_.9fr] md:gap-16">
        <div>
          <h1 className="in">Find a venue worth celebrating.</h1>
          <p className="in d1 mt-5 max-w-[46ch] text-[17px] text-muted">
            Hand-picked halls, gardens and terraces across five cities. Tell us about your event and see what fits.
          </p>
          <form className="search in d2" onSubmit={onSubmit} aria-label="Search venues">
            <label>Event
              <select name="event" defaultValue=""><option value="">Any</option>{EVENT_TYPES.map((e) => <option key={e}>{e}</option>)}</select>
            </label>
            <label>City
              <select name="city" defaultValue=""><option value="">Any</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label>Guests
              <select name="guests" defaultValue="0"><option value="0">Any</option><option value="100">Up to 100</option><option value="300">Up to 300</option><option value="600">Up to 600</option></select>
            </label>
            <label>Budget
              <select name="budget" defaultValue="0"><option value="0">Any</option><option value="5">Under ₹5L</option><option value="10">Under ₹10L</option><option value="20">Under ₹20L</option></select>
            </label>
            <button className="btn b1 gb" type="submit">Explore venues</button>
          </form>
        </div>
        <div className="relative">
          <div className="arch hero-arch in d1" aria-hidden="true">
            <div className="px" ref={px}>
              <div className="zoomimg">
                <Image src="/venues/the-royal-terrace.jpg" alt="" fill priority sizes="(min-width: 900px) 460px, 90vw" className="object-cover" />
              </div>
            </div>
            {SHOW_LIGHTS && <div className="lights"><b /><b /><b /><b /><b /><b /><b /></div>}
          </div>
          <div className="tag in d3"><strong>The Royal Terrace</strong><span>Mumbai · terrace celebrations</span></div>
        </div>
      </div>
    </header>
  );
}
