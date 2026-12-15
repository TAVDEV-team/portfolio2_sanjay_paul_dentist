"use client";
import { FaUserMd, FaXRay, FaHeart } from "react-icons/fa";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function CoreValues() {
  const { dictionary: t } = useLanguage();
  const icons = [FaUserMd, FaXRay, FaHeart];

  return (
    <section className="bg-mist py-16 md:py-20">
      <div className="wrap">
        <h2 className="max-w-xl text-3xl font-bold text-ink md:text-4xl">{t.aboutPage.valuesTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.aboutPage.values.map(({ title, text }, index) => {
            const Icon = icons[index];
            return (
              <div key={title} className="rounded-2xl border border-transparent bg-white p-8 transition-colors hover:border-brand/30">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}