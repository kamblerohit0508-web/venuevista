import Image from "next/image";
import "./visuals.css";

function hueFor(slug: string) {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

/** Shows the venue's first photo if it has one, otherwise a painted placeholder. */
export default function VenueArt({ slug, name, image, sizes }: { slug: string; name: string; image?: string; sizes?: string }) {
  if (image) {
    return <Image src={image} alt={name} fill sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"} className="object-cover" />;
  }
  return <div className="scene zoom" style={{ "--h": hueFor(slug) } as React.CSSProperties} role="img" aria-label={`${name} (photo coming soon)`} />;
}
