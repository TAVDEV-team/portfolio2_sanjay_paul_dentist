import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import BookButton from "./BookButton";
import { services, splitTitle, fromPrice } from "@/app/lib/servicesData";

const featured = ["root_canal_treatment", "extraction", "scaling", "filling", "crown", "complete_denture"];

export default function Services() {
  const list = featured.map((s) => services.find((x) => x.slug === s)!).filter(Boolean);

  return (
    <section className="bg-white py-16 md:py-24" id="services">
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Comprehensive Dental Services
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              From routine checkups to complex aesthetic procedures, we provide a wide range of services to keep your smile bright and healthy. Prices are listed openly.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-semibold text-brand"
          >
            All services and prices
            <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <ul className="overflow-hidden rounded-2xl border border-slate-200">
          {list.map((s, i) => {
            const { en, bn } = splitTitle(s.title);
            const price = fromPrice(s);
            return (
              <li key={s.slug} className="border-b border-slate-200 last:border-b-0">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 px-5 py-6 transition-colors hover:bg-mist md:grid-cols-[3rem_1fr_9rem_2rem] md:px-7"
                >
                  <span className="hidden text-sm font-bold tabular-nums text-slate-400 md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-brand">
                      {en}
                    </h3>
                    {bn && <p className="text-sm font-medium text-brand/80">{bn}</p>}
                    <p className="mt-1.5 line-clamp-2 max-w-xl text-sm leading-relaxed text-slate-600">
                      {s.desc}
                    </p>
                  </div>

                  <div className="text-right">
                    {price ? (
                      <>
                        <p className="text-xs text-slate-500">Starting from</p>
                        <p className="text-xl font-extrabold tabular-nums text-ink">৳ {price}</p>
                      </>
                    ) : (
                      <p className="text-sm font-semibold text-ink">Price on consultation</p>
                    )}
                  </div>

                  <FaArrowRight
                    className="hidden h-4 w-4 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-brand md:block"
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-mist px-6 py-6 sm:flex-row sm:items-center md:px-8">
          <div>
            <p className="font-bold text-ink">Not sure which treatment you need?</p>
            <p className="text-sm text-slate-600">Message us your problem and we will guide you.</p>
          </div>
          <BookButton />
        </div>
      </div>
    </section>
  );
}