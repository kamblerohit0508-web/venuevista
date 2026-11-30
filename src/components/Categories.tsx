import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import "./visuals.css";
import "./photos.css";
import "./cat-border.css";
import { fmtLakh, type Venue } from "@/lib/venues";

const CATS = [
  { key: "Wedding", label: "Weddings", cls: "c1", img: "/categories/wedding.jpg", tag: "Mandaps, lawns and grand halls for the big day." },
  { key: "Corporate", label: "Corporate", cls: "c2", img: "/categories/corporate.jpg", tag: "Offsites, launches and town halls, AV ready." },
  { key: "Birthday", label: "Birthdays", cls: "c3", img: "/categories/birthday.jpg", tag: "From intimate dinners to big nights out." },
  { key: "Engagement", label: "Engagements", cls: "c4", img: "/categories/engagement.jpg", tag: "Warm, intimate settings for the first yes." },
  { key: "Private party", label: "Private parties", cls: "c5", img: "/categories/private-party.jpg", tag: "Lounges and rooftops after dark." },
];

export default function Categories({ venues }: { venues: Venue[] }) {
  const cities = new Set(venues.map((v) => v.city)).size;
  return (
    <section id="categories" className="section">
      <div className="wrap">
        <Reveal>
          <div className="hd2">
            <div>
              <h2>What are you celebrating?</h2>
              <p>Start with the occasion and we will show you the places built for it.</p>
            </div>
            <div className="hd2-aside">
              <div className="hd2-stat">{venues.length} venues<span>across {cities} cities</span></div>
              <a href="#explore" className="hd2-link">Browse all venues <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </Reveal>
        <div className="cats">
          {CATS.map((c, i) => {
            const vs = venues.filter((v) => v.eventTypes.includes(c.key));
            const n = vs.length;
            const minFee = n ? Math.min(...vs.map((v) => v.feeLakh)) : 0;
            const maxCap = n ? Math.max(...vs.map((v) => v.capacityMax)) : 0;
            return (
              <Reveal key={c.key} delay={i * 0.08} className="cat-wrap contents">
                <Link href={`/?event=${encodeURIComponent(c.key)}#explore`} className={`cat ${c.cls}`}>
                  <div className="ring-wrap">
                    <div className="arch">
                      <div className="zoomimg">
                        <Image src={c.img} alt="" fill sizes="(min-width: 1000px) 20vw, 68vw" className="object-cover" />
                      </div>
                      <div className="cat-info">
                        <b>{c.tag}</b>
                        <span>Up to {maxCap} guests</span>
                      </div>
                    </div>
                  </div>
                  <h3>{c.label}</h3>
                  <p>{n} {n === 1 ? "venue" : "venues"}{n ? ` · from ${fmtLakh(minFee)}` : ""}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
