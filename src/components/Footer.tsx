import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-14 text-sm text-muted">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-[23px] font-semibold text-ink">
              VenueVista<span className="ml-0.5 inline-block h-[7px] w-[7px] rounded-full bg-gold" />
            </Link>
            <p className="mt-3 max-w-[30ch]">Find the right place for the day that matters.</p>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold text-ink">Explore</h4>
            <a className="block py-1 hover:text-ink" href="/#explore">All venues</a>
            <a className="block py-1 hover:text-ink" href="/#explore">By city</a>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold text-ink">Categories</h4>
            <a className="block py-1 hover:text-ink" href="/#categories">Weddings</a>
            <a className="block py-1 hover:text-ink" href="/#categories">Corporate</a>
            <a className="block py-1 hover:text-ink" href="/#categories">Birthdays</a>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold text-ink">Company</h4>
            <a className="block py-1 hover:text-ink" href="/#how">How it works</a>
            <a className="block py-1 hover:text-ink" href="mailto:hello@venuevista.example">Contact</a>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-line pt-5">
          <span>© 2026 VenueVista. A prototype built for an assessment.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
