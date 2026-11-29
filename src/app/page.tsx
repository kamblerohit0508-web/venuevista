import { Suspense } from "react";
import Hero from "@/components/Hero";
import HomeData from "@/components/HomeData";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Suspense fallback={<div className="section"><div className="wrap text-muted">Loading venues…</div></div>}>
        <HomeData />
      </Suspense>

      <section id="explore" className="section">
        <div className="wrap"><Reveal><div className="head"><h2>Narrow it down, see results instantly.</h2><p>Filters arrive in block 3.</p></div></Reveal></div>
      </section>

      <section id="how" className="section band">
        <div className="wrap"><Reveal><div className="head"><h2>From idea to enquiry in three steps.</h2><p>Discover, compare, enquire.</p></div></Reveal></div>
      </section>
    </main>
  );
}
