"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#explore", label: "Explore" },
  { href: "/#categories", label: "Categories" },
  { href: "/#how", label: "How it works" },
];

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
      <div className="wrap flex h-[64px] items-center justify-between md:h-[68px]">
        <Link href="/" className="whitespace-nowrap font-serif text-[22px] font-semibold md:text-[23px]" onClick={() => setOpen(false)}>
          VenueVista<span className="ml-0.5 inline-block h-[7px] w-[7px] rounded-full bg-gold" />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-[15px] text-muted md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">{l.label}</a>
          ))}
        </nav>
        {/* wrapper hides the button on phones (the .btn class would otherwise override "hidden") */}
        <div className="hidden md:block">
          <a href="/#explore" className="btn b1 whitespace-nowrap !min-h-[42px] !px-5">Plan your event</a>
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
