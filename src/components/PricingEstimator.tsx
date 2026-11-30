"use client";
import { useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import type { Venue } from "@/lib/venues";
import "./pricing.css";

type V = Pick<Venue, "id" | "slug" | "name" | "city" | "feeLakh" | "pricePerPlate" | "capacityMax">;
const L = (x: number) => `₹${x.toFixed(2)}L`;
const round50 = (n: number) => Math.round(n / 50) * 50;

export default function PricingEstimator({ venues }: { venues: V[] }) {
  const [id, setId] = useState<number | undefined>(venues[0]?.id);
  const [guests, setGuests] = useState(100);
  const v = venues.find((x) => x.id === id) ?? venues[0];
  if (!v) return null;

  const g = Math.min(Math.max(guests, 10), v.capacityMax);
  const catering = (g * v.pricePerPlate) / 100000;
  const total = v.feeLakh + catering;
  const feePct = Math.round((v.feeLakh / total) * 100);

  const packages = [
    { name: "Essential", rate: v.pricePerPlate },
    { name: "Signature", rate: round50(v.pricePerPlate * 1.25) },
    { name: "Grand", rate: round50(v.pricePerPlate * 1.6) },
  ];

  return (
    <section id="pricing" className="section dark-ch">
      <div className="wrap">
        <Reveal>
          <div className="head">
            <h2>See what it costs before you ask.</h2>
            <p>Choose a venue and a guest count. The estimate is the venue fee plus catering per plate, the same figure your enquiry carries.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="price-grid">
            <div className="pcard">
              <h3>Your event</h3>
              <label className="field" htmlFor="pv">Venue
                <select id="pv" className="input" value={v.id} onChange={(e) => { const nv = venues.find((x) => x.id === Number(e.target.value)); setId(Number(e.target.value)); if (nv) setGuests((p) => Math.min(p, nv.capacityMax)); }}>
                  {venues.map((x) => <option key={x.id} value={x.id}>{x.name}, {x.city}</option>)}
                </select>
              </label>
              <label className="field" htmlFor="pg">Guests: <span className="pgv">{g}</span>
                <input id="pg" type="range" min={10} max={v.capacityMax} step={10} value={g} onChange={(e) => setGuests(Number(e.target.value))} />
              </label>
              <p className="small-note m-0">This venue holds up to {v.capacityMax} guests.</p>
            </div>

            <div className="pcard" aria-live="polite">
              <h3>Estimated total</h3>
              <div className="pbar" aria-hidden="true"><i style={{ width: `${feePct}%` }} /><i style={{ width: `${100 - feePct}%` }} /></div>
              <div className="legend"><span><em style={{ background: "var(--color-gold)" }} />Venue fee</span><span><em style={{ background: "var(--color-forest)" }} />Catering</span></div>
              <div className="brk">
                <div><span>Venue fee</span><b>{L(v.feeLakh)}</b></div>
                <div><span>Catering, {g} guests × ₹{v.pricePerPlate.toLocaleString("en-IN")}</span><b>{L(catering)}</b></div>
              </div>
              <div className="ptotal"><span>Total</span><b>{L(total)}</b></div>
              <Link href={`/venues/${v.slug}`} className="btn b1 mt-5 w-full">Enquire about {v.name}</Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="pk2">
            {packages.map((p) => (
              <div key={p.name}>
                <strong>{p.name}</strong>
                <b>₹{p.rate.toLocaleString("en-IN")}<small> / plate</small></b>
                <span>About {L(v.feeLakh + (g * p.rate) / 100000)} at {g} guests</span>
              </div>
            ))}
          </div>
          <p className="small-note">Sample packages for this prototype. Your enquiry carries the Essential estimate, and the venue confirms the final quote.</p>
        </Reveal>
      </div>
    </section>
  );
}
