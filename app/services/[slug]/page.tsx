import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetail from "@/components/ServiceDetail";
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
  return <ServiceDetail service={service} />;
}
