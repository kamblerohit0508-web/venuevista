"use client";
import { useEffect } from "react";
import Link from "next/link";
import "./polish.css";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main className="lost">
      <div>
        <div className="lost-arch" aria-hidden="true" />
        <h1>Something went wrong on our side.</h1>
        <p>It is not you. Try again in a moment, and if it keeps happening, head back to the home page.</p>
        <div className="row2">
          <button type="button" className="btn b1" onClick={() => reset()}>Try again</button>
          <Link href="/" className="btn b2">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
