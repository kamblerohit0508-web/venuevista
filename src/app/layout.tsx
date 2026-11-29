import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import "./mobile.css";
import "./polish.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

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
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <ScrollProgress />
        <Nav />
        <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
