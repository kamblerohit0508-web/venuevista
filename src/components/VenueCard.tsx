import Link from "next/link";
import VenueArt from "./VenueArt";
import { estimateLakh, fmtLakh, type Venue } from "@/lib/venues";

type Props = { v: Venue; large?: boolean; estimateGuests?: number };

export default function VenueCard({ v, large = false, estimateGuests }: Props) {
  return (
    <Link href={`/venues/${v.slug}`} className="card block h-full">
      <div className={`relative ${large ? "aspect-[16/10]" : "aspect-[4/3]"} overflow-hidden`}>
        <VenueArt slug={v.slug} name={v.name} image={v.images[0]} />
        <span className="rt">★ {v.rating.toFixed(1)}</span>
      </div>
      <div className="p-[16px_18px_18px]">
        <h3>{v.name}</h3>
        <div className="text-sm text-muted">{v.area}, {v.city} · up to {v.capacityMax} guests</div>
        <div>{v.eventTypes.slice(0, 3).map((e) => <span key={e} className="badge">{e}</span>)}</div>
        <div className="vrow">
          {estimateGuests ? (
            <><span>Est. total, {estimateGuests} guests</span><b>{fmtLakh(estimateLakh(v, estimateGuests))}</b></>
          ) : (
            <><span>Venue fee from</span><b>{fmtLakh(v.feeLakh)}</b></>
          )}
        </div>
      </div>
    </Link>
  );
}
