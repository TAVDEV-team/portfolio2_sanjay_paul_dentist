import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import Biography from "@/components/Biography";
import CoreValues from "@/components/CoreValues";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { site } from "@/app/lib/siteConfig";

export const metadata: Metadata = {
  title: `About ${site.doctor} in ${site.area}`,
  description: `Learn about ${site.doctor}, BDS, and the dental care available at ${site.name} in ${site.area}.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.doctor} in ${site.area} | ${site.name}`,
    description: `Learn about ${site.doctor}, BDS, and the dental care available at ${site.name} in ${site.area}.`,
    url: "/about",
    images: [{ url: "/sanjoy2.jpg", alt: site.doctor }],
  },
  twitter: {
    title: `About ${site.doctor} in ${site.area} | ${site.name}`,
    description: `Learn about ${site.doctor}, BDS, and the dental care available at ${site.name} in ${site.area}.`,
    images: ["/sanjoy2.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <Biography />
      <CoreValues />
      <CTA />
      <Footer />
    </main>
  );
}
