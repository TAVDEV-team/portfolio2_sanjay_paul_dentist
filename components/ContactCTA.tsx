"use client";
import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ContactCTA() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="wrap pb-16">
      <div className="rounded-3xl bg-ink p-8 text-white md:p-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold md:text-3xl">{t.services.unsure}</h2>
            <p className="mt-3 text-slate-300">
              {t.contact.ctaIntro.replace("{doctor}", site.doctor)}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a href={telLink} className="btn border border-white/30 text-white hover:bg-white/10">
              <FaPhoneAlt aria-hidden /> {t.buttons.call} {site.phone}
            </a>
          </div>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-bold text-white">{t.aboutPage.chamber}</dt>
            <dd className="mt-1 text-slate-300">{site.address.slice(1, 3).join(", ")}</dd>
          </div>
          <div>
            <dt className="font-bold text-white">{t.contact.workingHours}</dt>
            <dd className="mt-1 text-slate-300">{t.services.chamberHoursValue}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}