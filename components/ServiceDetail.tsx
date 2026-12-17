"use client";
import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/app/lib/servicesData";
import { useLanguage } from "@/i18n/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServiceDetail({ service }: { service: Service }) {
  const { dictionary: t } = useLanguage();
  const localized = t.catalog[service.slug as keyof typeof t.catalog];

  return (
    <main>
      <Navbar />
      <div className="wrap py-8 md:py-12">
        <Link href="/services" className="text-sm font-semibold text-brand hover:underline">{t.services.detailAllServices}</Link>

        <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div>
            <h1 className="text-3xl font-extrabold text-ink md:text-5xl">{localized.title}</h1>
            <p className="mt-4 text-slate-700">{localized.description}</p>
            <p className="mt-4 text-slate-700">
              {t.services.typicalDuration}: <strong className="text-ink">{localized.duration}</strong>
            </p>

            <h2 className="mt-8 text-xl font-bold text-ink">{t.services.aboutService}</h2>
            <div className="mt-3 max-w-prose space-y-3 leading-relaxed text-slate-700">
              {localized.details.map((detail) => <p key={detail}>{detail}</p>)}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
            <Image src={service.img} alt={localized.title} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>

        <h2 className="mt-12 text-xl font-bold text-ink">{t.services.pricesHeading}</h2>
        <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
          {service.prices.map((price, index) => (
            <li key={`${service.slug}-${index}`} className="flex items-center justify-between gap-4 py-4">
              <span className="text-slate-700">{localized.prices[index] ?? price.name}</span>
              <span className="whitespace-nowrap text-lg font-bold text-ink">
                {typeof price.price === "number"
                  ? `৳ ${price.price}`
                  : price.price === "Discuss"
                    ? t.services.consultationPrice
                    : `৳ ${price.price}`}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </main>
  );
}
