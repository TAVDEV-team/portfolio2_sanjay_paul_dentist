import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import heroImg from "../public/sanjoy2.jpg";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";

export default function Hero() {
  return (
    <section className="bg-mist" id="hero">
      <div className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.25fr_1fr] md:py-20">
        <div>
          <p className="mb-4 text-sm font-semibold text-brand">Trusted dental care in {site.area}</p>
          <h1 className="text-4xl font-extrabold leading-[1.1] text-ink md:text-6xl">
            Your Smile,
            <br />
            Our Priority
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-700">
            Experience world-class dental treatments with the latest technology and a compassionate team dedicated to your oral health.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a href={telLink} className="btn btn-line">
              <FaPhoneAlt aria-hidden /> {site.phone}
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-600">
            Sat–Thu 10 AM – 8 PM, Friday 3 PM – 8 PM. সিরিয়ালের জন্য WhatsApp করুন।
          </p>
        </div>

        <figure className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <Image src={heroImg} alt={site.doctor} priority className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-center">
            <p className="font-bold text-ink">{site.doctor}</p>
            <p className="text-sm text-slate-600">{site.degree}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
