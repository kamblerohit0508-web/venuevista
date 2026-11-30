import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import "./mobile.css";
import "./polish.css";
import "./motion.css";
import "./glass.css";
import "./type.css";
import "./fixes.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SilkBackground from "@/components/SilkBackground";

// opsz gives large headlines finer hairlines; SOFT rounds the terminals slightly
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz", "SOFT"], variable: "--font-fraunces", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

const description =
  "Discover, compare and enquire about wedding, corporate and party venues across Mumbai, Delhi, Bengaluru, Pune and Hyderabad.";

export const metadata: Metadata = {
  title: "VenueVista | Find a venue worth celebrating",
  description,
  openGraph: { title: "VenueVista | Find a venue worth celebrating", description, type: "website" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FAF7F2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`}>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <SilkBackground />
        <ScrollProgress />
        <Nav />
        <div className="above-stage">
          <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
