import VenueArt from "./VenueArt";
import type { Venue } from "@/lib/venues";
import "./detail.css";

/** Shows real photos when the venue has them, painted placeholders otherwise. */
export default function Gallery({ v }: { v: Venue }) {
  const tile = (i: number) => <VenueArt slug={`${v.slug}-${i}`} name={`${v.name}, view ${i + 1}`} image={v.images[i]} sizes="(min-width: 768px) 25vw, 40vw" />;
  return (
    <div className="gal">
      <div className="big">{tile(0)}</div>
      <div className="small">
        {[1, 2, 3, 4].map((i) => <div key={i} className="tile">{tile(i)}</div>)}
      </div>
    </div>
  );
}
