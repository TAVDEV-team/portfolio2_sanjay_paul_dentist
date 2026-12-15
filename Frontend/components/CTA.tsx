import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";

export default function CTA() {
  return (
    <section className="bg-white py-16">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-2xl font-bold md:text-4xl">Ready for a Healthier Smile?</h2>
            <p className="mt-3 text-slate-300">Schedule your consultation with {site.doctor} today.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <BookButton label="Book an Appointment" />
              <a href={telLink} className="btn border border-white/30 text-white hover:bg-white/10">
                <FaPhoneAlt aria-hidden /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}