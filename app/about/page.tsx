import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import Biography from "@/components/Biography";
import CoreValues from "@/components/CoreValues";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "About" };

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
