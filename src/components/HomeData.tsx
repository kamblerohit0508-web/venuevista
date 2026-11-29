import { connection } from "next/server";
import { getVenues } from "@/lib/venues";
import Categories from "./Categories";
import FeaturedVenues from "./FeaturedVenues";
import Explore from "./Explore";
import Spotlight from "./Spotlight";
import PricingEstimator from "./PricingEstimator";
import HowItWorks from "./HowItWorks";
import Trust from "./Trust";

/** Reads venues from the database at request time (needed because cacheComponents is on). */
export default async function HomeData() {
  await connection();
  const venues = await getVenues();

  if (!venues.length) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxWidth: 560, textAlign: "center" }}>
          <h2>Venues are taking a moment to load.</h2>
          <p className="mt-3 text-muted">Please refresh the page in a minute. If it keeps happening, the database may be waking up.</p>
        </div>
      </section>
    );
  }

  const byRating = [...venues].sort((a, b) => b.rating - a.rating);
  return (
    <>
      <Categories venues={venues} />
      <FeaturedVenues venues={venues} />
      <Explore venues={venues} />
      <Spotlight venues={venues} />
      <PricingEstimator venues={byRating} />
      <HowItWorks />
      <Trust venues={venues} />
    </>
  );
}
