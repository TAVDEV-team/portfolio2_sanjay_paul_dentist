import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";

export default function ServicesHero() {
  return (
    <section className="bg-mist">
      <div className="wrap py-12 md:py-16">
        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight text-ink md:text-5xl">
          Professional Dental Services for Your Perfect Smile
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-700">
          We provide comprehensive dental treatments using the latest technology and care in {site.area}. Every price is listed below.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookButton label="Book Now" />
          <a href={telLink} className="btn btn-line"><FaPhoneAlt aria-hidden /> Call Us</a>
        </div>
      </div>
    </section>
  );
}
