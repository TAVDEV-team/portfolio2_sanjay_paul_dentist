"use client";
import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import clinicImg from "../public/interior.jpg";
import { site } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function AboutUs() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="bg-white py-16 md:py-24" id="about">
      <div className="wrap grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <div className="relative mx-auto w-full max-w-md pb-6 md:max-w-none">
          <div aria-hidden className="absolute -bottom-0 -left-4 top-6 w-full rounded-[2rem] bg-brand/15" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-200">
            <Image
              src={clinicImg}
              alt={t.homeAbout.heading}
              fill
              sizes="(min-width: 768px) 32rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-0 right-4 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-lg shadow-ink/10">
            <p className="text-xs text-slate-500">{t.homeAbout.ledBy}</p>
            <p className="font-bold text-ink">{site.doctor}</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-brand">{t.homeAbout.eyebrow} {site.name}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
            {t.homeAbout.heading}
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            {t.homeAbout.paragraph1.replace("{name}", site.name).replace("{area}", t.site.area)}
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            {t.homeAbout.paragraph2.replace("{doctor}", site.doctor)}
          </p>

          <ul className="mt-7 space-y-3">
            {t.homeAbout.commitments.map((c) => (
              <li key={c} className="flex items-start gap-3 font-medium text-ink">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">
                  <FaCheck aria-hidden />
                </span>
                {c}
              </li>
            ))}
          </ul>

          <Link href="/about" className="btn btn-dark mt-9">
            {t.homeAbout.meetDoctor} {site.doctor}
          </Link>
        </div>
      </div>
    </section>
  );
}