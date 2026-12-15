import type { Metadata } from "next";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaClock, FaDirections } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import HoursList from "@/components/HoursList";
import { site, telLink, waLink } from "@/app/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or visit ${site.name} in ${site.area}. Chamber hours and map.`,
};

const fullAddress = site.address.slice(1).join(", ");
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${site.name}, ${fullAddress}`)}`;

export default function ContactPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-gradient-to-b from-mist to-white">
        <div className="wrap py-12 md:py-16">
          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">
            Contact {site.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-700">
            Book your serial on WhatsApp, call the chamber, or visit us in {site.area}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a href={telLink} className="btn btn-line">
              <FaPhoneAlt aria-hidden /> Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 pb-16 pt-4 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-6">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
            <a href={telLink} className="flex items-center gap-4 p-5 hover:bg-mist">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-brand">
                <FaPhoneAlt aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-slate-500">Phone</span>
                <span className="block text-lg font-bold text-ink">{site.phone}</span>
              </span>
              <span className="text-sm font-semibold text-brand">Call</span>
            </a>

            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 hover:bg-mist">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-brand">
                <FaWhatsapp className="h-5 w-5" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-slate-500">WhatsApp</span>
                <span className="block text-lg font-bold text-ink">Book a serial</span>
                <span className="block text-sm text-slate-600">The message is already written for you.</span>
              </span>
              <span className="text-sm font-semibold text-brand">Open</span>
            </a>

            <div className="flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-brand">
                <FaMapMarkerAlt aria-hidden />
              </span>
              <address className="not-italic">
                <span className="block text-xs text-slate-500">Chamber address</span>
                <span className="mt-0.5 block font-bold text-ink">{site.address[0]}</span>
                <span className="block text-slate-700">{fullAddress}</span>
              </address>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <FaClock className="text-brand" aria-hidden /> Chamber days and time
            </h2>
            <HoursList hours={site.hours} />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="min-h-[420px] flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-mist">
            <iframe
              title="Chamber location map"
              src={site.mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[420px] w-full border-0"
            />
          </div>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <FaDirections aria-hidden /> Get directions in Google Maps
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}