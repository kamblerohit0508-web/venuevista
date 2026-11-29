"use client";
import { useRouter } from "next/navigation";
import { EVENT_TYPES, CITIES } from "@/lib/venues";
import PhotoRing from "./PhotoRing";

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
        <div className="in d1"><PhotoRing /></div>
      </div>
    </header>
  );
}
