import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import VenueCard from "./VenueCard";
import type { Venue } from "@/lib/venues";

export default function FeaturedVenues({ venues }: { venues: Venue[] }) {
  const top = [...venues].sort((a, b) => b.rating - a.rating).slice(0, 5);
  if (!top.length) return null;
  return (
    <section id="featured" className="section band">
      <div className="wrap">
        <Reveal>
          <div className="hd2">
            <div>
              <h2>Venues people ask for first.</h2>
              <p>The highest-rated spaces on VenueVista, with the numbers you need to decide.<span className="md:hidden"> Swipe to see more.</span></p>
            </div>
            <div className="hd2-aside">
              <a href="#explore" className="hd2-link">See all {venues.length} venues <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </Reveal>
        <div className="feat grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {top.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 0.08} className={`h-full ${i === 0 ? "lg:col-span-2" : ""}`}>
              <VenueCard v={v} large={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
