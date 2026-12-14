import Image from "next/image";
import clinicImg from "../public/interior.jpg";
import { site } from "@/app/lib/siteConfig";

export default function AboutUs() {
  return (
    <section className="bg-mist py-16 md:py-20" id="about">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <Image src={clinicImg} alt="Dental clinic interior" className="h-auto w-full rounded-2xl" />
        <div>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">Committed to Excellence in Patient Care</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            At {site.name}, we understand that visiting the dentist can be stressful. That&apos;s why we&apos;ve designed our clinic in {site.area} to be a calm place for our patients.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Our team, led by {site.doctor}, uses modern equipment to provide treatments that are precise, comfortable, and tailored to the needs of every patient.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-300 pt-8">
            <div>
              <dt className="text-sm text-slate-600">Years of Experience</dt>
              <dd className="text-3xl font-bold text-ink">{site.experience}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-600">Happy Patients</dt>
              <dd className="text-3xl font-bold text-ink">{site.patients}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
