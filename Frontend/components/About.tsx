import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import clinicImg from "../public/interior.jpg";
import { site } from "@/app/lib/siteConfig";

const commitments = [
  "Precise treatment with modern equipment",
  "Comfortable, calm care at every visit",
  "Plans tailored to each patient",
];

export default function AboutUs() {
  return (
    <section className="bg-white py-16 md:py-24" id="about">
      <div className="wrap grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <div className="relative mx-auto w-full max-w-md pb-6 md:max-w-none">
          <div aria-hidden className="absolute -bottom-0 -left-4 top-6 w-full rounded-[2rem] bg-brand/15" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-200">
            <Image
              src={clinicImg}
              alt="Treatment room at the clinic"
              fill
              sizes="(min-width: 768px) 32rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-0 right-4 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-lg shadow-ink/10">
            <p className="text-xs text-slate-500">Led by</p>
            <p className="font-bold text-ink">{site.doctor}</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-brand">About {site.name}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
            Committed to Excellence in Patient Care
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            At {site.name}, we understand that visiting the dentist can be stressful. That&apos;s why we&apos;ve designed our clinic in {site.area} to be a calm place for our patients.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Our team, led by {site.doctor}, uses modern equipment to provide treatments that are precise, comfortable, and tailored to the needs of every patient.
          </p>

          <ul className="mt-7 space-y-3">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-3 font-medium text-ink">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">
                  <FaCheck aria-hidden />
                </span>
                {c}
              </li>
            ))}
          </ul>

          <Link href="/about" className="btn btn-dark mt-9">
            Meet {site.doctor}
          </Link>
        </div>
      </div>
    </section>
  );
}