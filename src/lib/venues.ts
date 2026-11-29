import { db } from "@/db";
import { venues } from "@/db/schema";

export type Venue = {
  id: number;
  slug: string;
  name: string;
  city: string;
  area: string;
  description: string;
  eventTypes: string[];
  capacityMax: number;
  feeLakh: number;
  pricePerPlate: number;
  rating: number;
  amenities: string[];
  images: string[];
};

export const EVENT_TYPES = ["Wedding", "Corporate", "Birthday", "Engagement", "Private party"] as const;
export const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad"] as const;

/** Estimated total in lakh: venue fee + guests x price per plate. Same formula the API stores. */
export const estimateLakh = (v: Pick<Venue, "feeLakh" | "pricePerPlate">, guests: number) =>
  v.feeLakh + (guests * v.pricePerPlate) / 100000;

export const fmtLakh = (x: number) => `₹${x < 10 ? x.toFixed(1) : Math.round(x)}L`;

export async function getVenues(): Promise<Venue[]> {
  try {
    const rows = await db.select().from(venues).orderBy(venues.id);
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      city: r.city,
      area: r.area,
      description: r.description,
      eventTypes: r.eventTypes ?? [],
      capacityMax: Number(r.capacityMax),
      feeLakh: Number(r.feeLakh),
      pricePerPlate: Number(r.pricePerPlate),
      rating: Number(r.rating),
      amenities: r.amenities ?? [],
      images: r.images ?? [],
    }));
  } catch (err) {
    console.error("getVenues failed", err);
    return [];
  }
}
