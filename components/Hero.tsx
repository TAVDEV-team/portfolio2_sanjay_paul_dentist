"use client";
import Image from "next/image";
import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaUserMd, FaSmile } from "react-icons/fa";
import heroImg from "../public/sanjoy2.jpg";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Hero() {
  const { dictionary: t } = useLanguage();
  const facts = [
    { icon: FaUserMd, label: t.hero.facts.experience, value: `${site.experience} ${t.hero.facts.years}` },
    { icon: FaSmile, label: t.hero.facts.patients, value: site.patients },
    { icon: FaClock, label: t.hero.facts.open, value: t.hero.facts.openHours },
    { icon: FaMapMarkerAlt, label: t.hero.facts.location, value: t.site.area },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white" id="hero">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="wrap relative pb-14 pt-12 md:pt-20">
        <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-x-14 md:gap-y-0">
          <div className="order-1 md:col-start-1 md:row-start-1 md:order-none">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand">
              <span className="h-2 w-2 rounded-full bg-brand" aria-hidden />
              {t.hero.eyebrow} {t.site.area}
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink md:text-6xl">
              {t.hero.titleStart} <span className="text-brand">{t.hero.titleHighlight}</span>,
              <br />
              {t.hero.titleEnd}
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-700">
              {t.hero.intro}
            </p>
          </div>

          <figure className="relative order-2 mx-auto w-full max-w-sm pb-6 md:col-start-2 md:row-span-2 md:row-start-1 md:order-none md:max-w-md">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[2.25rem] border border-brand/25"
            />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#cfe6e1]">
              <Image
                src={heroImg}
                alt={site.doctor}
                fill
                priority
                sizes="(min-width: 768px) 28rem, 90vw"
                className="object-cover mix-blend-multiply"
              />
            </div>
            <figcaption className="absolute inset-x-5 bottom-0 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-lg shadow-ink/10">
              <div>
                <p className="font-bold text-ink">{site.doctor}</p>
                <p className="text-sm text-slate-600">{site.degree}</p>
              </div>
              <span className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-brand">BDS</span>
            </figcaption>
          </figure>

          <div className="order-3 md:col-start-1 md:row-start-2 md:order-none">
            <div className="flex flex-col gap-3 sm:flex-row">
              <BookButton />
              <a href={telLink} className="btn btn-line">
                <FaPhoneAlt aria-hidden /> {site.phone}
              </a>
            </div>

            <p className="mt-5 text-sm text-slate-600">
              {t.hero.bookingNote}
            </p>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 bg-white px-6 py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-brand">
                <Icon aria-hidden />
              </span>
              <div>
                <dt className="text-xs text-slate-500">{label}</dt>
                <dd className="font-bold text-ink">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}