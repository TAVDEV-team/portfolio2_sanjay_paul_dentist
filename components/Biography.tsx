"use client";
import { FaGraduationCap, FaBriefcaseMedical, FaTooth, FaMapMarkerAlt } from "react-icons/fa";
import { site } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Biography() {
  const { dictionary: t } = useLanguage();
  const details = [
    { icon: FaGraduationCap, label: t.aboutPage.qualification, value: site.degree },
    { icon: FaBriefcaseMedical, label: t.aboutPage.experience, value: t.aboutPage.experienceValue.replace("{years}", site.experience) },
    { icon: FaTooth, label: t.aboutPage.specialties, value: t.aboutPage.specialtiesValue },
    { icon: FaMapMarkerAlt, label: t.aboutPage.chamber, value: t.site.area },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="wrap grid items-start gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">{t.aboutPage.biographyTitle}</h2>
          <p className="mt-6 max-w-prose text-xl leading-relaxed text-ink">
            {t.aboutPage.biographyLead.replace("{doctor}", site.doctor)}
          </p>
          <div className="mt-5 max-w-prose space-y-4 leading-relaxed text-slate-700">
            <p>{t.aboutPage.biographyParagraph1}</p>
            <p>{t.aboutPage.biographyParagraph2}</p>
          </div>
          <blockquote className="mt-10 border-l-4 border-gold pl-5 text-xl font-semibold leading-snug text-ink">
            “{t.aboutPage.quote}”
            <footer className="mt-2 text-sm font-medium text-slate-500">{site.doctor}</footer>
          </blockquote>
        </div>

        <div className="rounded-3xl bg-mist p-7 md:p-8">
          <h3 className="text-xl font-bold text-ink">{t.aboutPage.professionalDetails}</h3>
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