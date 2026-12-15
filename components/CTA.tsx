"use client";
import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function CTA() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="bg-white py-16">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-2xl font-bold md:text-4xl">{t.cta.title}</h2>
            <p className="mt-3 text-slate-300">{t.cta.text.replace("{doctor}", site.doctor)}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <BookButton label={t.buttons.bookAppointment} />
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