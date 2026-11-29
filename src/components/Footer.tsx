import Link from "next/link";
import FooterWordmark from "./FooterWordmark";
import "./footer.css";

const CATS = [
  ["Weddings", "Wedding"], ["Corporate", "Corporate"], ["Birthdays", "Birthday"],
  ["Engagements", "Engagement"], ["Private parties", "Private party"],
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <p>Find the right place for the day that matters.</p>
            <a href="mailto:hello@venuevista.example">hello@venuevista.example</a>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/#explore">All venues</Link>
            <Link href="/#featured">Top picks</Link>
            <Link href="/#pricing">Pricing</Link>
          </div>
          <div>
            <h4>Categories</h4>
            {CATS.map(([label, key]) => <Link key={key} href={`/?event=${encodeURIComponent(key)}#explore`}>{label}</Link>)}
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/#how">How it works</Link>
            <a href="mailto:hello@venuevista.example">Contact</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 VenueVista. A prototype built for an assessment.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
