"use client";
import Image from "next/image";
import heroImg from "../public/sanjoy2.jpg";
import { site } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function AboutHero() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="bg-mist">
      <div className="wrap grid items-center gap-8 py-12 md:grid-cols-[auto_1fr] md:gap-12 md:py-16">
        <Image src={heroImg} alt={site.doctor} priority className="mx-auto h-48 w-48 rounded-full border-4 border-white object-cover md:h-60 md:w-60" />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-extrabold leading-tight text-ink md:text-5xl">{t.aboutPage.heroTitle}</h1>
          <p className="mt-2 text-xl font-semibold text-brand">{t.aboutPage.heroSubtitle}</p>
          <p className="mt-4 text-lg text-slate-700">{t.aboutPage.heroExperience.replace("{years}", site.experience)}</p>
        </div>
      </div>
    </section>
  );
}
