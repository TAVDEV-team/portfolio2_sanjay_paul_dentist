import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServicesGrid from "@/components/ServicesGrid";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { site } from "@/app/lib/siteConfig";

export const metadata: Metadata = {
  title: `Dental Services and Prices in ${site.area}`,
  description: `Explore dental treatments and prices at ${site.name} in ${site.area}, including root canal treatment, scaling, fillings, crowns and dentures.`,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Dental Services and Prices in ${site.area} | ${site.name}`,
    description: `Explore dental treatments and prices at ${site.name} in ${site.area}, including root canal treatment, scaling, fillings, crowns and dentures.`,
    url: "/services",
    images: [{ url: "/sanjoy2.jpg", alt: site.doctor }],
  },
  twitter: {
    title: `Dental Services and Prices in ${site.area} | ${site.name}`,
    description: `Explore dental treatments and prices at ${site.name} in ${site.area}, including root canal treatment, scaling, fillings, crowns and dentures.`,
    images: ["/sanjoy2.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <ServicesHero />
      <ServicesGrid />
      <ContactCTA />
      <Footer />
    </main>
  );
}
