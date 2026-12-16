import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";
import { site } from "@/app/lib/siteConfig";

export const metadata: Metadata = {
  title: `Contact a Dentist in ${site.area}`,
  description: `Call, WhatsApp or visit ${site.name} at ${site.address.slice(1).join(", ")}. See clinic hours and directions.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact a Dentist in ${site.area} | ${site.name}`,
    description: `Call, WhatsApp or visit ${site.name} at ${site.address.slice(1).join(", ")}. See clinic hours and directions.`,
    url: "/contact",
    images: [{ url: "/sanjoy2.jpg", alt: site.doctor }],
  },
  twitter: {
    title: `Contact a Dentist in ${site.area} | ${site.name}`,
    description: `Call, WhatsApp or visit ${site.name} at ${site.address.slice(1).join(", ")}. See clinic hours and directions.`,
    images: ["/sanjoy2.jpg"],
  },
};

export default function ContactPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Dhaka",
  });
  return <ContactPageContent today={today} />;
}