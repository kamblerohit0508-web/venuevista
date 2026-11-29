"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { EVENT_TYPES, estimateLakh, fmtLakh, type Venue } from "@/lib/venues";
import { enquirySchema } from "@/lib/enquiry-schema";
import "./detail.css";

type Opt = Pick<Venue, "id" | "name" | "feeLakh" | "pricePerPlate" | "capacityMax" | "eventTypes">;
type Values = { name: string; email: string; phone: string; venueId: number; eventType: string; eventDate: string; guestCount: number; message: string };
type Status = "idle" | "submitting" | "success" | "error";
type Done = { ref: string; estimateLakh: number; venue: string; date: string; guests: number; eventType: string };

export default function EnquiryPanel({ venue, options }: { venue: Opt; options: Opt[] }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [done, setDone] = useState<Done | null>(null);
  const [minDate, setMinDate] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [v, setV] = useState<Values>({
    name: "", email: "", phone: "", venueId: venue.id,
    eventType: venue.eventTypes[0] ?? "Wedding", eventDate: "",
    guestCount: Math.min(100, venue.capacityMax), message: "",
  });

  useEffect(() => {
    const d = new Date(); d.setDate(d.getDate() + 1);
    setMinDate(d.toISOString().slice(0, 10));
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const chosen = options.find((o) => o.id === v.venueId) ?? venue;
  const estimate = estimateLakh(chosen, v.guestCount || 0);

  const clientErrors = useMemo(() => {
    const out: Record<string, string> = {};
    const r = enquirySchema.safeParse({ ...v, message: v.message || undefined });
    if (!r.success) for (const i of r.error.issues) { const k = String(i.path[0]); if (!out[k]) out[k] = i.message; }
    if (!out.guestCount && v.guestCount > chosen.capacityMax) out.guestCount = `This venue fits up to ${chosen.capacityMax} guests`;
    return out;
  }, [v, chosen.capacityMax]);

  const err = (k: string) => (touched[k] || serverErrors[k] ? serverErrors[k] ?? clientErrors[k] : undefined);
  const set = <K extends keyof Values>(k: K, val: Values[K]) => { setV((p) => ({ ...p, [k]: val })); setServerErrors((p) => { const n = { ...p }; delete n[k]; return n; }); };
  const blur = (k: string) => setTouched((p) => ({ ...p, [k]: true }));

  async function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (status === "submitting") return;
    setTouched({ name: true, email: true, phone: true, eventDate: true, guestCount: true, eventType: true });
    if (Object.keys(clientErrors).length) return;
    setStatus("submitting");
    try {
      const fd = (document.getElementById("hp") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, message: v.message || undefined, website: fd }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201) {
        setDone({ ref: data.ref ?? "—", estimateLakh: data.estimateLakh ?? estimate, venue: chosen.name, date: v.eventDate, guests: v.guestCount, eventType: v.eventType });
        setStatus("success");
      } else if (res.status === 422 && data.errors) {
        setServerErrors(data.errors); setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field = (id: keyof Values, label: string, input: React.ReactNode) => (
    <label className="field" htmlFor={id}>
      {label}
      {input}
      {err(id) && <div className="err" id={`${id}-err`} role="alert">{err(id)}</div>}
    </label>
  );
  const aria = (id: string) => ({ id, "aria-invalid": err(id) ? true : undefined, "aria-describedby": err(id) ? `${id}-err` : undefined, onBlur: () => blur(id) });

  return (
    <>
      <div className={`enq-bd ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`enq ${open ? "open" : ""}`} id="enquire" aria-label="Enquire about this venue">
        <button type="button" className="enq-x" onClick={() => setOpen(false)} aria-label="Close enquiry form">×</button>

        {status === "success" && done ? (
          <div className="ok" role="status">
            <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" /><path d="M19 33l9 9 17-19" /></svg>
            <h2 className="mt-3">Enquiry received</h2>
            <p className="text-muted">We have sent your request to {done.venue}. They usually reply within one working day.</p>
            <div className="ticket">
              <div><span>Reference</span><span className="ref !text-ink">{done.ref}</span></div>
              <div><span>Venue</span><b>{done.venue}</b></div>
              <div><span>Event</span><b>{done.eventType}</b></div>
              <div><span>Date</span><b>{done.date}</b></div>
              <div><span>Guests</span><b>{done.guests}</b></div>
              <div><span>Estimate</span><b>{fmtLakh(done.estimateLakh)}</b></div>
            </div>
            <Link href="/#explore" className="btn b1 w-full">Explore more venues</Link>
          </div>
        ) : (
          <>
            <h2>Enquire about this venue</h2>
            <p className="price">Venue fee from <b>{fmtLakh(chosen.feeLakh)}</b></p>
            {status === "error" && (
              <div className="banner mb-3" role="alert">
                We couldn&apos;t send that. Your details are still here.
                <button type="button" onClick={() => submit()}>Try again</button>
              </div>
            )}
            <form onSubmit={submit} noValidate>
              <div className="hp" aria-hidden="true"><label>Website<input id="hp" name="website" tabIndex={-1} autoComplete="off" /></label></div>
              {field("name", "Your name", <input className="input" type="text" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />)}
              {field("email", "Email", <input className="input" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />)}
              {field("phone", "Phone", <input className="input" type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />)}
              {field("venueId", "Venue", (
                <select className="input" value={v.venueId} onChange={(e) => set("venueId", Number(e.target.value))} id="venueId">
                  {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </select>
              ))}
              {field("eventType", "Event type", (
                <select className="input" value={v.eventType} onChange={(e) => set("eventType", e.target.value)} {...aria("eventType")}>
                  {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              ))}
              {field("eventDate", "Event date", <input className="input" type="date" min={minDate || undefined} value={v.eventDate} onChange={(e) => set("eventDate", e.target.value)} {...aria("eventDate")} />)}
              {field("guestCount", "Guests", (
                <>
                  <input className="input" type="number" inputMode="numeric" min={10} max={chosen.capacityMax} value={v.guestCount || ""} onChange={(e) => set("guestCount", Number(e.target.value))} {...aria("guestCount")} />
                  <input type="range" min={10} max={chosen.capacityMax} step={10} value={Math.min(v.guestCount || 10, chosen.capacityMax)} onChange={(e) => set("guestCount", Number(e.target.value))} aria-label="Guests slider" tabIndex={-1} />
                </>
              ))}
              {field("message", "Anything we should know? (optional)", <textarea className="input" maxLength={1000} value={v.message} onChange={(e) => set("message", e.target.value)} id="message" />)}
              <div className="est" aria-live="polite"><span>Estimated total</span><b>{fmtLakh(estimate)}</b></div>
              <button className="btn b1 w-full" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? (<><span className="spin" aria-hidden="true" />Sending…</>) : "Send enquiry"}
              </button>
              <p className="small-note m-0">Indicative estimate: venue fee plus catering for your guest count. The venue confirms the final quote.</p>
            </form>
          </>
        )}
      </aside>

      <div className="enq-bar">
        <div><span>Venue fee from</span><b>{fmtLakh(venue.feeLakh)}</b></div>
        <button type="button" className="btn b1" onClick={() => setOpen(true)}>Enquire now</button>
      </div>
    </>
  );
}
