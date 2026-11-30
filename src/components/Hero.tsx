"use client";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, MapPin, PartyPopper, Users, Wallet } from "lucide-react";
import { EVENT_TYPES, CITIES } from "@/lib/venues";
import PhotoRing from "./PhotoRing";
import "./search.css";

export default function Hero() {
  const router = useRouter();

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
      <div className="wrap grid items-center gap-9 md:grid-cols-[1.05fr_.95fr] md:gap-12">
        <div>
          <h1 className="in">Find a venue worth celebrating.</h1>
          <p className="in d1">
            Halls, gardens and terraces in five cities, with honest prices up front. Tell us the occasion and see what fits.
          </p>
          <form className="search s2 in d2" onSubmit={onSubmit} aria-label="Search venues">
            <label className="sf"><span className="sf-l"><PartyPopper size={14} />Event</span>
              <select name="event" defaultValue=""><option value="">Any</option>{EVENT_TYPES.map((e) => <option key={e}>{e}</option>)}</select>
              <ChevronDown className="sf-c" size={16} aria-hidden="true" />
            </label>
            <label className="sf"><span className="sf-l"><MapPin size={14} />City</span>
              <select name="city" defaultValue=""><option value="">Any</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
              <ChevronDown className="sf-c" size={16} aria-hidden="true" />
            </label>
            <label className="sf"><span className="sf-l"><Users size={14} />Guests</span>
              <select name="guests" defaultValue="0"><option value="0">Any</option><option value="100">Up to 100</option><option value="300">Up to 300</option><option value="600">Up to 600</option></select>
              <ChevronDown className="sf-c" size={16} aria-hidden="true" />
            </label>
            <label className="sf"><span className="sf-l"><Wallet size={14} />Budget</span>
              <select name="budget" defaultValue="0"><option value="0">Any</option><option value="5">Under ₹5L</option><option value="10">Under ₹10L</option><option value="20">Under ₹20L</option></select>
              <ChevronDown className="sf-c" size={16} aria-hidden="true" />
            </label>
            <button className="btn b1 gb sbtn" type="submit">Explore venues <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
        </div>
        <div className="in d1"><PhotoRing /></div>
      </div>
    </header>
  );
}
