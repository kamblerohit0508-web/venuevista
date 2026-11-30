import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// each link opens Explore with these filters applied (same mechanism as the hero search)
const SEARCHES = [
  ["Weddings in Pune", "/?event=Wedding&city=Pune#explore"],
  ["Corporate under ₹10L", "/?event=Corporate&budget=10#explore"],
  ["Birthdays for 50", "/?event=Birthday&guests=50#explore"],
  ["Hyderabad weddings", "/?event=Wedding&city=Hyderabad#explore"],
] as const;

export default function QuickStarts() {
  return (
    <div className="qs">
      <span className="qs-l">Popular searches</span>
      <div className="qs-row">
        {SEARCHES.map(([label, href]) => (
          <Link key={label} href={href}>{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>
        ))}
      </div>
    </div>
  );
}
