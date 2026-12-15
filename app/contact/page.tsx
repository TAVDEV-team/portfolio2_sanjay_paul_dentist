import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";
import { site } from "@/app/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or visit ${site.name} in ${site.area}. Chamber hours and map.`,
};

export default function ContactPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Dhaka",
  });
  return <ContactPageContent today={today} />;
}