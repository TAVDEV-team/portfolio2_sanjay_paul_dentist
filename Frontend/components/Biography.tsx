import { site } from "@/app/lib/siteConfig";

const details = [
  ["Qualification", site.degree],
  ["Experience", `${site.experience} Years Clinical Experience`],
  ["Specialties", "Root Canal, Tooth Extraction, Dental Cleaning"],
  ["Patients Treated", `${site.patients} Happy Patients`],
];

export default function Biography() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="wrap grid items-start gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-ink">Dedicated to Better Dental Health</h2>
          <div className="mt-6 max-w-prose space-y-4 leading-relaxed text-slate-700">
            <p>{site.doctor} has been providing trusted dental treatment for patients across Bangladesh for more than a decade.</p>
            <p>His mission is to provide modern dental care that is safe, comfortable, and affordable for every patient.</p>
            <p>Through continuous learning and modern equipment, he ensures that patients receive the best treatment for long-term oral health.</p>
          </div>
          <blockquote className="mt-8 border-l-4 border-gold pl-4 text-lg font-semibold text-ink">
            “Healthy smiles build confidence and improve lives.”
          </blockquote>
        </div>

        <div className="rounded-2xl bg-mist p-8">
          <h3 className="text-xl font-bold text-ink">Professional Details</h3>
          <dl className="mt-6 divide-y divide-slate-300">
            {details.map(([k, v]) => (
              <div key={k} className="py-4">
                <dt className="text-sm text-slate-600">{k}</dt>
                <dd className="font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
