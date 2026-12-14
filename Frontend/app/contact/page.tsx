import type { Metadata } from "next";
import { FaPhoneAlt } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import { site, telLink } from "@/app/lib/siteConfig";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="bg-mist">
        <div className="wrap py-12 md:py-16">
          <h1 className="text-3xl font-extrabold text-ink md:text-5xl">Contact Our Dental Clinic</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-700">Book your dental appointment or visit our chamber for professional treatment.</p>
        </div>
      </section>

      <section className="wrap grid gap-6 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-ink">Appointment Phone Number</h2>
          <a href={telLink} className="mt-3 block text-4xl font-extrabold text-brand">{site.phone}</a>
          <p className="mb-6 mt-3 text-slate-600">Call this number to book an appointment with the dentist.</p>
          <a href={telLink} className="btn btn-dark"><FaPhoneAlt aria-hidden /> Call now</a>
        </div>
        <div className="rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-ink">WhatsApp Consultation</h2>
          <p className="mt-3 text-4xl font-extrabold text-brand">{site.phone}</p>
          <p className="mb-6 mt-3 text-slate-600">Chat directly with the doctor. The message to book a serial is already written for you.</p>
          <BookButton label="Message on WhatsApp" />
        </div>
      </section>

      <section className="bg-mist py-12">
        <div className="wrap">
          <h2 className="text-3xl font-bold text-ink">Chamber Information</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8">
              <h3 className="text-xl font-bold text-ink">Chamber Location</h3>
              <p className="mt-4 leading-relaxed text-slate-700">
                {site.address.map((l) => (<span key={l} className="block">{l}</span>))}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8">
              <h3 className="text-xl font-bold text-ink">Chamber Days & Time</h3>
              <ul className="mt-4 divide-y divide-slate-200 text-slate-700">
                {site.hours.map(([day, time]) => (
                  <li key={day} className="flex justify-between py-2.5">
                    <span>{day}</span><span className="font-semibold text-ink">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-bold text-ink">Find Our Chamber</h2>
        <div className="mt-6 h-[400px] overflow-hidden rounded-2xl border border-slate-200">
          <iframe title="Chamber location map" src={site.mapSrc} loading="lazy" className="h-full w-full border-0" />
        </div>
      </section>
      <Footer />
    </main>
  );
}
