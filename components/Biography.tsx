import { FaGraduationCap, FaBriefcaseMedical, FaTooth, FaMapMarkerAlt } from "react-icons/fa";
import { site } from "@/app/lib/siteConfig";

const details = [
  { icon: FaGraduationCap, label: "Qualification", value: site.degree },
  { icon: FaBriefcaseMedical, label: "Experience", value: `${site.experience} years of clinical experience` },
  { icon: FaTooth, label: "Specialties", value: "Root Canal, Tooth Extraction, Dental Cleaning" },
  { icon: FaMapMarkerAlt, label: "Chamber", value: site.area },
];

export default function Biography() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="wrap grid items-start gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">Dedicated to Better Dental Health</h2>
          <p className="mt-6 max-w-prose text-xl leading-relaxed text-ink">
            {site.doctor} has been providing trusted dental treatment for patients across Bangladesh for more than a decade.
          </p>
          <div className="mt-5 max-w-prose space-y-4 leading-relaxed text-slate-700">
            <p>His mission is to provide modern dental care that is safe, comfortable, and affordable for every patient.</p>
            <p>Through continuous learning and modern equipment, he ensures that patients receive the best treatment for long-term oral health.</p>
          </div>
          <blockquote className="mt-10 border-l-4 border-gold pl-5 text-xl font-semibold leading-snug text-ink">
            “Healthy smiles build confidence and improve lives.”
            <footer className="mt-2 text-sm font-medium text-slate-500">{site.doctor}</footer>
          </blockquote>
        </div>

        <div className="rounded-3xl bg-mist p-7 md:p-8">
          <h3 className="text-xl font-bold text-ink">Professional Details</h3>
          <dl className="mt-6 space-y-5">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand">
                  <Icon aria-hidden />
                </span>
                <div>
                  <dt className="text-sm text-slate-600">{label}</dt>
                  <dd className="font-semibold text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}