import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, Check } from "lucide-react";
import Gallery from "@/components/Gallery";
import EnquiryPanel from "@/components/EnquiryPanel";
import VenueCard from "@/components/VenueCard";
import Reveal from "@/components/Reveal";
import { fmtLakh, getVenues } from "@/lib/venues";
import "@/components/detail.css";

export default function VenuePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="page-top section"><div className="wrap text-muted">Loading venue…</div></main>}>
      <VenueContent params={params} />
    </Suspense>
  );
}

const round50 = (n: number) => Math.round(n / 50) * 50;

async function VenueContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connection();
  const all = await getVenues();
  const v = all.find((x) => x.slug === slug);
  if (!v) notFound();

  const similar = all
    .filter((x) => x.id !== v.id)
    .sort((a, b) => Number(b.city === v.city) - Number(a.city === v.city) || b.rating - a.rating)
    .slice(0, 3);

  const packages = [
    { name: "Essential", rate: v.pricePerPlate, note: "Core menu, standard décor and house sound." },
    { name: "Signature", rate: round50(v.pricePerPlate * 1.25), note: "Extended menu, styled décor and live counters." },
    { name: "Grand", rate: round50(v.pricePerPlate * 1.6), note: "Premium menu, custom décor and a dedicated coordinator." },
  ];

  const options = all.map(({ id, name, feeLakh, pricePerPlate, capacityMax, eventTypes }) => ({ id, name, feeLakh, pricePerPlate, capacityMax, eventTypes }));
  const current = options.find((o) => o.id === v.id)!;

  return (
    <main className="page-top section !pt-[88px]">
      <div className="wrap">
        <Link href="/#explore" className="crumb"><ArrowLeft size={16} /> All venues</Link>
        <h1 className="in mt-2 !text-[clamp(36px,5vw,56px)]">{v.name}</h1>
        <p className="in d1 mb-6 mt-2 text-muted">{v.area}, {v.city} · ★ {v.rating.toFixed(1)}</p>

        <Gallery v={v} />

        <div className="detail mt-10">
          <div>
            <p className="m-0 max-w-[62ch] text-[17px]">{v.description}</p>
            <div className="stat3">
              <div><b>{v.capacityMax}</b><span>max guests</span></div>
              <div><b>{fmtLakh(v.feeLakh)}</b><span>venue fee from</span></div>
              <div><b>{v.eventTypes.length}</b><span>event types</span></div>
            </div>
            <div>{v.eventTypes.map((e) => <span key={e} className="badge !mt-0">{e}</span>)}</div>

            {v.amenities.length > 0 && (
              <section className="dsec">
                <h2>Amenities</h2>
                <ul className="amen">{v.amenities.map((a) => <li key={a}><Check size={18} />{a}</li>)}</ul>
              </section>
            )}

            <section className="dsec">
              <h2>Pricing, in plain numbers</h2>
              <p className="mt-2 text-muted">Venue fee {fmtLakh(v.feeLakh)}, plus catering per plate. The estimate on the right uses the Essential rate.</p>
              <div className="pk">
                {packages.map((p) => (
                  <div key={p.name}><h3>{p.name}</h3><b>₹{p.rate.toLocaleString("en-IN")}<small className="text-sm text-muted"> / plate</small></b><p>{p.note}</p></div>
                ))}
              </div>
              <p className="small-note">Sample packages for this prototype. The venue confirms the final quote.</p>
            </section>

            <section className="dsec">
              <h2>Where to find it</h2>
              <p className="mt-2 text-muted">{v.area}, {v.city}. Exact address and directions are shared once the venue replies to your enquiry.</p>
            </section>
          </div>

          <EnquiryPanel venue={current} options={options} />
        </div>

        {similar.length > 0 && (
          <section className="dsec">
            <h2>More places like this</h2>
            <div className="vgrid mt-5" style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {similar.map((s, i) => <Reveal key={s.id} delay={i * 0.08} className="h-full"><VenueCard v={s} /></Reveal>)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
