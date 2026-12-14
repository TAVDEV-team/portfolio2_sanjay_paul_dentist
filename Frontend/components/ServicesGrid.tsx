import Link from "next/link";
import { services, splitTitle, fromPrice } from "@/app/lib/servicesData";

export default function ServicesGrid() {
  return (
    <section className="wrap py-12">
      <h2 className="text-2xl font-bold text-ink md:text-3xl">Our Treatment Services</h2>
      <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {services.map((s) => {
          const { en, bn } = splitTitle(s.title);
          const price = fromPrice(s);
          return (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 hover:bg-mist md:px-3">
                <div>
                  <h3 className="text-lg font-bold text-ink">
                    {en} {bn && <span className="ml-1 font-medium text-slate-500">{bn}</span>}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-slate-600">{s.desc}</p>
                </div>
                <p className="text-right text-sm text-slate-600">
                  {price ? (<>from <span className="block text-xl font-bold text-ink">৳ {price}</span></>) : (<span className="font-semibold text-ink">Discuss</span>)}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
