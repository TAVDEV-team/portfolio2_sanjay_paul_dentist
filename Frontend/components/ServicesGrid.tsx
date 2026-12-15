"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FaSearch, FaArrowRight } from "react-icons/fa";
import { services, splitTitle, fromPrice } from "@/app/lib/servicesData";
import BookButton from "./BookButton";

export default function ServicesGrid() {
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return services;
    return services.filter((s) => `${s.title} ${s.desc}`.toLowerCase().includes(term));
  }, [q]);

  return (
    <section className="wrap py-12 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink md:text-3xl">Our Treatment Services</h2>
          <p className="mt-1 text-sm text-slate-600" aria-live="polite">
            Showing {list.length} of {services.length} treatments
          </p>
        </div>
        <label className="relative block w-full md:w-80">
          <span className="sr-only">Search services</span>
          <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: root canal, দাঁত তোলা..."
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-brand"
          />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-semibold text-ink">No treatment matches “{q}”.</p>
          <p className="mb-5 mt-1 text-sm text-slate-600">Ask us directly and we will tell you if we can help.</p>
          <BookButton label="Ask on WhatsApp" />
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {list.map((s) => {
            const { en, bn } = splitTitle(s.title);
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
                      {en} {bn && <span className="ml-1 text-base font-medium text-slate-500">{bn}</span>}
                    </h3>
                    <p className="mt-1 line-clamp-2 max-w-xl text-sm text-slate-600">{s.desc}</p>
                  </div>
                  <div className="flex items-center gap-4 pr-1 text-right">
                    <p className="text-xs text-slate-500">
                      {price ? (
                        <>from<span className="block text-xl font-extrabold text-ink">৳ {price}</span></>
                      ) : (
                        <span className="text-sm font-semibold text-ink">On consultation</span>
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