import Link from "next/link";
import "./polish.css";

export const metadata = { title: "Page not found | VenueVista" };

export default function NotFound() {
  return (
    <main className="lost">
      <div>
        <div className="lost-arch" aria-hidden="true" />
        <h1>That venue is not on the guest list.</h1>
        <p>The page you were looking for does not exist or has moved. Browse the venues instead and find one that fits.</p>
        <div className="row2">
          <Link href="/#explore" className="btn b1">Browse venues</Link>
          <Link href="/" className="btn b2">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
