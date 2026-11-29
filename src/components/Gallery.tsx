import VenueArt from "./VenueArt";
import type { Venue } from "@/lib/venues";
import "./detail.css";

/**
 * Real photos when a venue has them; painted placeholders otherwise.
 * A venue with exactly one photo gets a single large image instead of a mixed bento.
 */
export default function Gallery({ v }: { v: Venue }) {
  if (v.images.length === 1) {
    return (
      <div className="gal" style={{ gridTemplateColumns: "1fr", gridTemplateRows: "auto", height: "auto" }}>
        <div className="big" style={{ gridRow: "auto", aspectRatio: "16 / 9" }}>
          <VenueArt slug={v.slug} name={v.name} image={v.images[0]} sizes="(min-width: 1200px) 1100px, 100vw" />
        </div>
      </div>
    );
  }
  const tile = (i: number) => (
    <VenueArt slug={`${v.slug}-${i}`} name={`${v.name}, view ${i + 1}`} image={v.images[i]} sizes="(min-width: 768px) 25vw, 40vw" />
  );
  return (
    <div className="gal">
      <div className="big">{tile(0)}</div>
      <div className="small">
        {[1, 2, 3, 4].map((i) => <div key={i} className="tile">{tile(i)}</div>)}
      </div>
    </div>
  );
}
