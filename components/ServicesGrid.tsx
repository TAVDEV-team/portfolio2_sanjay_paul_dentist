"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FaSearch, FaArrowRight } from "react-icons/fa";
import { services, fromPrice } from "@/app/lib/servicesData";
import BookButton from "./BookButton";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ServicesGrid() {
  const [q, setQ] = useState("");
  const { dictionary: t } = useLanguage();

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return services;
    return services.filter((s) => {
      const localized = t.catalog[s.slug as keyof typeof t.catalog];
      return `${localized.title} ${localized.description}`.toLowerCase().includes(term);
    });
  }, [q, t]);

  return (
    <section className="wrap py-12 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink md:text-3xl">{t.services.gridTitle}</h2>
          <p className="mt-1 text-sm text-slate-600" aria-live="polite">
            {t.services.showing.replace("{shown}", String(list.length)).replace("{total}", String(services.length))}
          </p>
        </div>
        <label className="relative block w-full md:w-80">
          <span className="sr-only">{t.services.searchLabel}</span>
          <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.services.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-brand"
          />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-semibold text-ink">{t.services.noResults.replace("{query}", q)}</p>
          <p className="mb-5 mt-1 text-sm text-slate-600">{t.services.noResultsHelp}</p>
          <BookButton label={t.buttons.askWhatsapp} />
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {list.map((s) => {
            const localized = t.catalog[s.slug as keyof typeof t.catalog];
            const price = fromPrice(s);
            return (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-brand hover:shadow-md hover:shadow-ink/5 md:gap-6 md:p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-mist md:h-24 md:w-24">
                    <Image src={s.img} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-ink group-hover:text-brand">
                      {localized.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 max-w-xl text-sm text-slate-600">{localized.description}</p>
                  </div>
                  <div className="flex items-center gap-4 pr-1 text-right">
                    <p className="text-xs text-slate-500">
                      {price ? (
                        <>{t.services.from}<span className="block text-xl font-extrabold text-ink">৳ {price}</span></>
                      ) : (
                        <span className="text-sm font-semibold text-ink">{t.services.onConsultation}</span>
                      )}
                    </p>
                    <FaArrowRight className="hidden text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand md:block" aria-hidden />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}