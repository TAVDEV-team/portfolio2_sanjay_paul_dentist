import Link from "next/link";
import { services, splitTitle, fromPrice } from "@/app/lib/servicesData";

const featured = ["root_canal_treatment", "extraction", "scaling", "filling", "crown", "complete_denture"];

export default function Services() {
  const list = featured.map((s) => services.find((x) => x.slug === s)!).filter(Boolean);

  return (
    <section className="bg-white py-16 md:py-20" id="services">
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Comprehensive Dental Services</h2>
            <p className="mt-3 text-slate-600">
              From routine checkups to complex aesthetic procedures, we provide a wide range of services to keep your smile bright and healthy. Prices are listed openly.
            </p>
          </div>
          <Link href="/services" className="font-semibold text-brand hover:underline">
            See all services and prices
          </Link>
        </div>

        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {list.map((s) => {
            const { en, bn } = splitTitle(s.title);
            const price = fromPrice(s);
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 hover:bg-mist md:px-3">
                  <div>
                    <h3 className="text-lg font-bold text-ink">
                      {en} {bn && <span className="ml-1 font-medium text-slate-500">{bn}</span>}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
                  </div>
                  <p className="text-right text-sm text-slate-600">
                    {price ? (
                      <>
                        from <span className="block text-xl font-bold text-ink">৳ {price}</span>
                      </>
                    ) : (
                      <span className="font-semibold text-ink">Discuss</span>
                    )}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
