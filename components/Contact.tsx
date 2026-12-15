"use client";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";
import BookButton from "./BookButton";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Contact() {
  const { dictionary: t } = useLanguage();
  return (
    <section className="bg-white py-16 md:py-20" id="contact">
      <div className="wrap">
        <div className="flex flex-col overflow-hidden rounded-3xl bg-ink text-white lg:flex-row">
          <div className="p-8 md:p-12 lg:w-2/5">
            <h2 className="text-3xl font-bold">{t.contact.title}</h2>
            <p className="mt-3 text-slate-300">{t.contact.intro.replace("{area}", t.site.area)}</p>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <FaMapMarkerAlt className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <div>
                  <p className="font-bold">{t.contact.location}</p>
                  <p className="text-sm text-slate-300">{site.address.slice(1).join(", ")}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <FaPhoneAlt className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <div>
                  <p className="font-bold">{t.contact.phone}</p>
                  <a href={telLink} className="text-sm text-slate-300 hover:text-white">{site.phone}</a>
                </div>
              </div>
              <div className="flex gap-4">
                <FaClock className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <div>
                  <p className="font-bold">{t.contact.workingHours}</p>
                  <p className="text-sm text-slate-300">{t.contact.homeHours}<br />{t.contact.fridayHours}</p>
                </div>
              </div>
            </div>
            <div className="mt-8"><BookButton /></div>
          </div>
          <div className="h-[380px] bg-slate-700 lg:h-auto lg:w-3/5">
            <iframe title={t.contact.mapTitle} src={site.mapSrc} loading="lazy" className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
