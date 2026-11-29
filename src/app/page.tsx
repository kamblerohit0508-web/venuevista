import { Suspense } from "react";
import Hero from "@/components/Hero";
import HomeData from "@/components/HomeData";
import Cta from "@/components/Cta";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Suspense fallback={<div className="section"><div className="wrap text-muted">Loading venues…</div></div>}>
        <HomeData />
      </Suspense>
      <Cta />
    </main>
  );
}
