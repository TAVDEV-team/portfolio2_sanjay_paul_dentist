import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetail from "@/components/ServiceDetail";
import { services, splitTitle } from "@/app/lib/servicesData";
import { site } from "@/app/lib/siteConfig";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return { title: "Service" };

  const title = splitTitle(s.title).en;
  const path = `/services/${slug}`;
  const pageTitle = `${title} in ${site.area} | ${site.name}`;
  const description = `${s.desc} Available at ${site.name} in ${site.area}. Contact the clinic for details and pricing.`;
  return {
    title: `${title} in ${site.area}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: pageTitle,
      description,
      url: path,
      images: [{ url: "/sanjoy2.jpg", alt: site.doctor }],
    },
    twitter: {
      title: pageTitle,
      description,
      images: ["/sanjoy2.jpg"],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
