import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main id="top">
      <section className="page-top section">
        <div className="wrap">
          <h1 className="in">Find a venue worth celebrating.</h1>
          <p className="in d1 mt-5 max-w-[46ch] text-[17px] text-muted">
            Hand-picked halls, gardens and terraces across five cities. Tell us about your event and see what fits.
          </p>
          <div className="in d2 mt-8 flex gap-3">
            <a href="#explore" className="btn b1">Explore venues</a>
            <a href="#how" className="btn b2">How it works</a>
          </div>
        </div>
      </section>

      <section id="categories" className="section">
        <div className="wrap"><Reveal><div className="head"><h2>What are you celebrating?</h2><p>Category cards arrive in block 2.</p></div></Reveal></div>
      </section>

      <section id="explore" className="section band">
        <div className="wrap"><Reveal><div className="head"><h2>Narrow it down, see results instantly.</h2><p>Filters and venue cards arrive in block 3.</p></div></Reveal></div>
      </section>

      <section id="how" className="section">
        <div className="wrap"><Reveal><div className="head"><h2>From idea to enquiry in three steps.</h2><p>Discover, compare, enquire.</p></div></Reveal></div>
      </section>
    </main>
  );
}
