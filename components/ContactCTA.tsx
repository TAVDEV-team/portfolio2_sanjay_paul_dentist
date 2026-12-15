import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";

export default function ContactCTA() {
  return (
    <section className="wrap pb-16">
      <div className="rounded-3xl bg-ink p-8 text-white md:p-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold md:text-3xl">Not sure which treatment you need?</h2>
            <p className="mt-3 text-slate-300">
              Send us a message or call, and we will help you choose a day and time to visit {site.doctor}.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a href={telLink} className="btn border border-white/30 text-white hover:bg-white/10">
              <FaPhoneAlt aria-hidden /> Call {site.phone}
            </a>
          </div>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-bold text-white">Chamber</dt>
            <dd className="mt-1 text-slate-300">{site.address.slice(1, 3).join(", ")}</dd>
          </div>
          <div>
            <dt className="font-bold text-white">Hours</dt>
            <dd className="mt-1 text-slate-300">Sat–Thu 10 AM – 8 PM, Friday 3 PM – 8 PM</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}