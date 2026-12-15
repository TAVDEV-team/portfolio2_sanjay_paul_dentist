import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { services } from "@/app/lib/servicesData";
import { site, telLink } from "@/app/lib/siteConfig";

export default function ServicesHero() {
  return (
    <section className="bg-gradient-to-b from-mist to-white">
      <div className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-ink">Services</span>
          </nav>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-5xl">
            Dental Services <span className="text-brand">and Prices</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
            Every treatment we offer in {site.area}, with its price listed openly. Choose a service to see the details, or message us to book.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton label="Book on WhatsApp" />
            <a href={telLink} className="btn btn-line">
              <FaPhoneAlt aria-hidden /> {site.phone}
            </a>
          </div>
        </div>

        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">Treatments available</dt>
            <dd className="text-3xl font-extrabold text-ink">{services.length}</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">Prices</dt>
            <dd className="font-bold text-ink">Listed on every service page</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">Chamber hours</dt>
            <dd className="font-bold text-ink">Sat–Thu 10 AM – 8 PM, Fri 3 PM – 8 PM</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}