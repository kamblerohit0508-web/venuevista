"use client";
import { Briefcase, Cake, Gem, Heart, MapPin, PartyPopper, Users, Wallet } from "lucide-react";
import { CITIES, EVENT_TYPES } from "@/lib/venues";
import "./filters.css";

const ICONS: Record<string, typeof Heart> = { Wedding: Heart, Corporate: Briefcase, Birthday: Cake, Engagement: Gem, "Private party": PartyPopper };
const GUEST_PRESETS = [50, 100, 250, 500];
const BUDGET_PRESETS = [{ l: "Under ₹5L", v: 5 }, { l: "Under ₹10L", v: 10 }, { l: "Under ₹20L", v: 20 }, { l: "Any", v: 30 }];

type Props = {
  f: { events: string[]; cities: string[]; guests: number; budget: number };
  open: boolean; count: number; activeCount: number;
  onEvent: (e: string) => void; onCity: (c: string) => void; onGuests: (n: number) => void; onBudget: (n: number) => void;
  onClear: () => void; onClose: () => void;
};

export default function FilterRail({ f, open, count, activeCount, onEvent, onCity, onGuests, onBudget, onClear, onClose }: Props) {
  const gp = ((f.guests - 20) / 980) * 100, bp = ((f.budget - 2) / 28) * 100;
  return (
    <aside className={`rail frail ${open ? "open" : ""}`} aria-label="Filters">
      <div className="fr-grab" aria-hidden="true" />
      <div className="fr-head">
        <h3>Filters</h3>
        {activeCount > 0 && <button type="button" className="linkbtn" onClick={onClear}>Reset</button>}
      </div>

      <div className="fgrp first">
        <h4><PartyPopper size={16} /> Event</h4>
        <div className="chips">
          {EVENT_TYPES.map((e) => { const Icon = ICONS[e]; return (
            <button key={e} type="button" className="chip fchip" aria-pressed={f.events.includes(e)} onClick={() => onEvent(e)}><Icon size={15} />{e}</button>
          ); })}
        </div>
      </div>

      <div className="fgrp">
        <h4><MapPin size={16} /> City</h4>
        <div className="chips">
          {CITIES.map((c) => <button key={c} type="button" className="chip" aria-pressed={f.cities.includes(c)} onClick={() => onCity(c)}>{c}</button>)}
        </div>
      </div>

      <div className="fgrp">
        <h4><Users size={16} /> Guests</h4>
        <div className="stepper">
          <button type="button" aria-label="Fewer guests" onClick={() => onGuests(Math.max(20, f.guests - 10))}>−</button>
          <output aria-live="polite">{f.guests}</output>
          <button type="button" aria-label="More guests" onClick={() => onGuests(Math.min(1000, f.guests + 10))}>+</button>
        </div>
        <input className="fr-range" type="range" min={20} max={1000} step={10} value={f.guests} style={{ "--p": gp } as React.CSSProperties}
          onChange={(e) => onGuests(+e.target.value)} aria-label="Number of guests" />
        <div className="presets">
          {GUEST_PRESETS.map((p) => <button key={p} type="button" className="chip sm" aria-pressed={f.guests === p} onClick={() => onGuests(p)}>{p}</button>)}
        </div>
      </div>

      <div className="fgrp">
        <h4><Wallet size={16} /> Budget <output>{f.budget >= 30 ? "Any" : `₹${f.budget}L`}</output></h4>
        <input className="fr-range" type="range" min={2} max={30} step={1} value={f.budget} style={{ "--p": bp } as React.CSSProperties}
          onChange={(e) => onBudget(+e.target.value)} aria-label="Maximum estimated total in lakh rupees" />
        <div className="presets">
          {BUDGET_PRESETS.map((p) => <button key={p.l} type="button" className="chip sm" aria-pressed={f.budget === p.v} onClick={() => onBudget(p.v)}>{p.l}</button>)}
        </div>
      </div>

      <div className="rail-done">
        <button type="button" className="btn b1 w-full" onClick={onClose}>Show {count} {count === 1 ? "venue" : "venues"}</button>
      </div>
    </aside>
  );
}
