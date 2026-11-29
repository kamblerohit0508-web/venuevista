import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { fmtLakh, type Venue } from "@/lib/venues";
import "./detail.css";
import "./pricing.css";

/** One venue in detail on the landing page: photo, key facts, amenities, and a way in. */
export default function Spotlight({ venues }: { venues: Venue[] }) {
  const sorted = [...venues].sort((a, b) => b.rating - a.rating);
  const pool = sorted.filter((x) => x.slug !== "the-seafront-lawn");
  const v = pool[5] ?? pool[0];
  if (!v) return null;
  return (
    <section id="spotlight" className="section dark-ch dark-top">
      <div className="wrap spot">
        <Reveal>
          <h2>In the spotlight: {v.name}</h2>
          <p className="mt-2 text-muted">{v.area}, {v.city} · ★ {v.rating.toFixed(1)}</p>
          <p className="mt-4 max-w-[52ch] text-[17px]">{v.description}</p>
          <div className="stat3">
            <div><b>{v.capacityMax}</b><span>max guests</span></div>
            <div><b>{fmtLakh(v.feeLakh)}</b><span>venue fee from</span></div>
            <div><b>₹{v.pricePerPlate.toLocaleString("en-IN")}</b><span>per plate</span></div>
          </div>
          {v.amenities.length > 0 && (
            <ul className="amen">{v.amenities.slice(0, 6).map((a) => <li key={a}><Check size={18} />{a}</li>)}</ul>
          )}
          <div className="spot-cta">
            <Link href={`/venues/${v.slug}`} className="btn b1">View venue</Link>
            <a href="#explore" className="btn b2">Compare venues</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="arch">
            <div className="spot-img">
              {v.images[0] ? (
                <Image src={v.images[0]} alt={v.name} fill sizes="(min-width: 900px) 460px, 90vw" className="object-cover" />
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
