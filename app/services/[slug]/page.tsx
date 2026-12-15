import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import { services, splitTitle } from "@/app/lib/servicesData";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s ? splitTitle(s.title).en : "Service" };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const { en, bn } = splitTitle(service.title);

  return (
    <main>
      <Navbar />
      <div className="wrap py-8 md:py-12">
        <Link href="/services" className="text-sm font-semibold text-brand hover:underline">All services</Link>

        <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div>
            <h1 className="text-3xl font-extrabold text-ink md:text-5xl">{en}</h1>
            {bn && <p className="mt-1 text-xl text-slate-500">{bn}</p>}
            {service.duration && <p className="mt-4 text-slate-700">Typical duration: <strong className="text-ink">{service.duration}</strong></p>}

            <h2 className="mt-8 text-xl font-bold text-ink">About the service</h2>
            <div className="mt-3 max-w-prose space-y-3 leading-relaxed text-slate-700">
              {service.desc1 && <p>{service.desc1}</p>}
              {service.desc2 && <p>{service.desc2}</p>}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
            <Image src={service.img} alt={en} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>

        <h2 className="mt-12 text-xl font-bold text-ink">Prices</h2>
        <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
          {service.prices.map((p) => (
            <li key={p.name} className="flex items-center justify-between gap-4 py-4">
              <span className="text-slate-700">{p.name}</span>
              <span className="whitespace-nowrap text-lg font-bold text-ink">{typeof p.price === "number" ? `৳ ${p.price}` : p.price}</span>
            </li>
          ))}
        </ul>

        {/* <div className="mt-8"><BookButton service={en} label={`Book ${en} on WhatsApp`} /></div> */}
      </div>
      <Footer />
    </main>
  );
}
