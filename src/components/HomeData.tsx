import { connection } from "next/server";
import { getVenues } from "@/lib/venues";
import Categories from "./Categories";
import FeaturedVenues from "./FeaturedVenues";
import Explore from "./Explore";
import HowItWorks from "./HowItWorks";
import Trust from "./Trust";

/** Reads venues from the database at request time (needed because cacheComponents is on). */
export default async function HomeData() {
  await connection();
  const venues = await getVenues();
  return (
    <>
      <Categories venues={venues} />
      <FeaturedVenues venues={venues} />
      <Explore venues={venues} />
      <HowItWorks />
      <Trust venues={venues} />
    </>
  );
}
