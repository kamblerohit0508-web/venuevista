import Link from "next/link";
import Reveal from "./Reveal";
import "./visuals.css";
import type { Venue } from "@/lib/venues";

const CATS = [
  { key: "Wedding", label: "Weddings", cls: "c1" },
  { key: "Corporate", label: "Corporate", cls: "c2" },
  { key: "Birthday", label: "Birthdays", cls: "c3" },
  { key: "Engagement", label: "Engagements", cls: "c4" },
  { key: "Private party", label: "Private parties", cls: "c5" },
];

export default function Categories({ venues }: { venues: Venue[] }) {
  return (
    <section id="categories" className="section">
      <div className="wrap">
        <Reveal><div className="head"><h2>What are you celebrating?</h2><p>Start with the occasion. We will show venues built for it.</p></div></Reveal>
        <div className="cats">
          {CATS.map((c, i) => {
            const n = venues.filter((v) => v.eventTypes.includes(c.key)).length;
            return (
              <Reveal key={c.key} delay={i * 0.08} className="cat-wrap contents">
                <Link href={`/?event=${encodeURIComponent(c.key)}#explore`} className={`cat ${c.cls}`}>
                  <div className="arch"><div className="scene zoom" /></div>
                  <h3>{c.label}</h3>
                  <p>{n} {n === 1 ? "venue" : "venues"}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
