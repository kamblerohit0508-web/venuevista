"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#explore", label: "Explore" },
  { href: "/#categories", label: "Categories" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#how", label: "How it works" },
];

/** Logo whose letters get heavier as the pointer comes near (hover devices only). */
function Logo({ onClick }: { onClick: () => void }) {
  const wrap = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(wrap.current?.querySelectorAll<HTMLElement>("[data-l]") ?? []);
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        letters.forEach((l) => {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          l.style.fontVariationSettings = `"wght" ${Math.round(560 + 340 * Math.max(0, 1 - d / 150))}`;
        });
      });
    };
    window.addEventListener("pointermove", move);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <Link ref={wrap} href="/" aria-label="VenueVista home" onClick={onClick}
      className="whitespace-nowrap font-serif text-[22px] md:text-[24px]" style={{ fontWeight: 600 }}>
      {"VenueVista".split("").map((c, i) => (
        <span key={i} data-l aria-hidden="true" className="inline-block transition-[font-variation-settings] duration-150"
          style={{ fontVariationSettings: '"wght" 560' }}>{c}</span>
      ))}
      <span aria-hidden="true" className="ml-0.5 inline-block h-[7px] w-[7px] rounded-full bg-gold" />
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
      style={{ background: scrolled || open ? "var(--color-ivory)" : "transparent", boxShadow: scrolled || open ? "0 1px 0 var(--color-line)" : "none" }}
    >
      {/* three columns keep the centre links still while the logo changes weight */}
      <div className="wrap grid h-[64px] grid-cols-[1fr_auto_1fr] items-center md:h-[68px]">
        <div className="justify-self-start"><Logo onClick={() => setOpen(false)} /></div>
        <nav aria-label="Main" className="hidden gap-8 text-[15px] text-muted md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative py-1 hover:text-ink">
              {l.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="col-start-3 justify-self-end">
          <div className="hidden md:block">
            <a href="/#explore" className="btn b1 gb whitespace-nowrap !min-h-[42px] !px-5">Plan your event</a>
          </div>
          <button
            type="button"
            className="-mr-2 inline-flex h-12 w-12 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[64px] bg-ivory px-6 pt-10 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-4xl">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="/#explore" onClick={() => setOpen(false)} className="btn b1 mt-10 w-full">Plan your event</a>
        </div>
      )}
    </header>
  );
}
