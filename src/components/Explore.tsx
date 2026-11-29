"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import Reveal from "./Reveal";
import VenueCard from "./VenueCard";
import { CITIES, EVENT_TYPES, estimateLakh, type Venue } from "@/lib/venues";
import "./explore.css";

type F = { events: string[]; cities: string[]; guests: number; budget: number; sort: string };
const D = { guests: 100, budget: 30 }; // budget 30 means "no limit"
type Getter = { get(k: string): string | null };
const list = (s: string | null) => (s ? s.split(",").filter(Boolean) : []);
const num = (s: string | null, d: number, min: number, max: number) => {
  const n = Number(s);
  return s && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : d;
};
const parse = (sp: Getter): F => ({
  events: list(sp.get("event")).filter((e) => (EVENT_TYPES as readonly string[]).includes(e)),
  cities: list(sp.get("city")).filter((c) => (CITIES as readonly string[]).includes(c)),
  guests: num(sp.get("guests"), D.guests, 20, 1000),
  budget: num(sp.get("budget"), D.budget, 2, 30),
  sort: sp.get("sort") ?? "rec",
});
const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export default function Explore({ venues }: { venues: Venue[] }) {
  const sp = useSearchParams();
  const spKey = sp.toString();
  const lastWritten = useRef(spKey);
  const [f, setF] = useState<F>(() => parse(sp));
  const [open, setOpen] = useState(false);

  // incoming navigation (hero search, category cards) updates the filters
  useEffect(() => {
    if (spKey === lastWritten.current) return;
    lastWritten.current = spKey;
    setF(parse(new URLSearchParams(spKey)));
  }, [spKey]);

  // keep the URL shareable without triggering a server round trip
  useEffect(() => {
    const p = new URLSearchParams();
    if (f.events.length) p.set("event", f.events.join(","));
    if (f.cities.length) p.set("city", f.cities.join(","));
    if (f.guests !== D.guests) p.set("guests", String(f.guests));
    if (f.budget !== D.budget) p.set("budget", String(f.budget));
    if (f.sort !== "rec") p.set("sort", f.sort);
    const q = p.toString();
    lastWritten.current = q;
    window.history.replaceState(null, "", q ? `?${q}` : window.location.pathname);
  }, [f]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const out = venues.filter(
      (v) =>
        v.capacityMax >= f.guests &&
        (f.budget >= 30 || estimateLakh(v, f.guests) <= f.budget) &&
        (!f.events.length || v.eventTypes.some((e) => f.events.includes(e))) &&
        (!f.cities.length || f.cities.includes(v.city))
    );
    if (f.sort === "price") out.sort((a, b) => estimateLakh(a, f.guests) - estimateLakh(b, f.guests));
    else if (f.sort === "cap") out.sort((a, b) => b.capacityMax - a.capacityMax);
    else out.sort((a, b) => b.rating - a.rating);
    return out;
  }, [venues, f]);

  const set = (patch: Partial<F>) => setF((p) => ({ ...p, ...patch }));
  const clear = () => setF({ events: [], cities: [], guests: D.guests, budget: D.budget, sort: f.sort });

  const active: { label: string; remove: () => void }[] = [
    ...f.events.map((e) => ({ label: e, remove: () => set({ events: f.events.filter((x) => x !== e) }) })),
    ...f.cities.map((c) => ({ label: c, remove: () => set({ cities: f.cities.filter((x) => x !== c) }) })),
    ...(f.guests !== D.guests ? [{ label: `${f.guests} guests`, remove: () => set({ guests: D.guests }) }] : []),
    ...(f.budget < 30 ? [{ label: `Under ₹${f.budget}L`, remove: () => set({ budget: D.budget }) }] : []),
  ];

  return (
    <section id="explore" className="section">
      <div className="wrap">
        <Reveal>
          <div className="head">
            <h2>Narrow it down, see results instantly.</h2>
            <p>Every filter updates the list as you go. Totals are venue fee plus catering for your guest count.</p>
          </div>
        </Reveal>

        <div className="explore">
          <div className={`backdrop ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className={`rail ${open ? "open" : ""}`} aria-label="Filters">
            <div className="grp">
              <h4>Event</h4>
              <div className="chips">
                {EVENT_TYPES.map((e) => (
                  <button key={e} type="button" className="chip" aria-pressed={f.events.includes(e)} onClick={() => set({ events: toggle(f.events, e) })}>{e}</button>
                ))}
              </div>
            </div>
            <div className="grp">
              <h4>City</h4>
              <div className="chips">
                {CITIES.map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={f.cities.includes(c)} onClick={() => set({ cities: toggle(f.cities, c) })}>{c}</button>
                ))}
              </div>
            </div>
            <div className="grp">
              <h4>Guests: <span className="gv">{f.guests}</span></h4>
              <input type="range" min={20} max={1000} step={10} value={f.guests} onChange={(e) => set({ guests: +e.target.value })} aria-label="Number of guests" />
            </div>
            <div className="grp">
              <h4>Estimated total up to: <span className="gv">{f.budget >= 30 ? "Any" : `₹${f.budget}L`}</span></h4>
              <input type="range" min={2} max={30} step={1} value={f.budget} onChange={(e) => set({ budget: +e.target.value })} aria-label="Maximum budget in lakh rupees" />
            </div>
            <div className="rail-done">
              <button type="button" className="btn b1 w-full" onClick={() => setOpen(false)}>Show {results.length} {results.length === 1 ? "venue" : "venues"}</button>
            </div>
          </aside>

          <div>
            <div className="rbar">
              <div className="rcount" aria-live="polite">{results.length} {results.length === 1 ? "venue" : "venues"}</div>
              <div className="flex items-center gap-3">
                <button type="button" className="btn b2 fbtn !min-h-[44px]" onClick={() => setOpen(true)}>
                  <SlidersHorizontal size={16} /> Filters{active.length ? ` (${active.length})` : ""}
                </button>
                <label className="sr-only" htmlFor="sort">Sort venues</label>
                <select id="sort" className="sort" value={f.sort} onChange={(e) => set({ sort: e.target.value })}>
                  <option value="rec">Recommended</option>
                  <option value="price">Price: low to high</option>
                  <option value="cap">Capacity: high to low</option>
                </select>
              </div>
            </div>

            {active.length > 0 && (
              <div className="active">
                {active.map((a) => (
                  <button key={a.label} type="button" className="xchip" onClick={a.remove} aria-label={`Remove filter ${a.label}`}>{a.label} <X size={14} /></button>
                ))}
                <button type="button" className="linkbtn" onClick={clear}>Clear all</button>
              </div>
            )}

            {results.length ? (
              <div className="vgrid">
                {results.map((v) => (
                  <div key={v.id} className="fadein"><VenueCard v={v} estimateGuests={f.guests} /></div>
                ))}
              </div>
            ) : (
              <div className="empty">
                <p className="m-0">No venue matches all of that. Try a higher budget or fewer guests.</p>
                <button type="button" className="btn b2 mt-4" onClick={clear}>Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
