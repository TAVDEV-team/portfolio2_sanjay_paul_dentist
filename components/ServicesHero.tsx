"use client";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import BookButton from "./BookButton";
import { services } from "@/app/lib/servicesData";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ServicesHero() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="bg-gradient-to-b from-mist to-white">
      <div className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">{t.services.breadcrumbHome}</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-ink">{t.services.breadcrumbServices}</span>
          </nav>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-5xl">
            {t.services.pageTitle} <span className="text-brand">{t.services.pageTitleAccent}</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
            {t.services.pageIntro.replace("{area}", t.site.area)}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton label={t.buttons.bookOnWhatsapp} />
            <a href={telLink} className="btn btn-line">
              <FaPhoneAlt aria-hidden /> {site.phone}
            </a>
          </div>
        </div>

        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">{t.services.treatmentsAvailable}</dt>
            <dd className="text-3xl font-extrabold text-ink">{services.length}</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">{t.services.prices}</dt>
            <dd className="font-bold text-ink">{t.services.pricesListed}</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-slate-500">{t.services.chamberHours}</dt>
            <dd className="font-bold text-ink">{t.services.chamberHoursValue}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}