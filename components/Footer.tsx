"use client";
import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { services } from "@/app/lib/servicesData";
import { site, telLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { dictionary: t } = useLanguage();
  const { facebook, instagram } = site.social;
  return (
    <footer className="bg-ink text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed">{site.doctor}, {site.degree}. {t.footer.dentalCare.replace("{area}", t.site.area)}</p>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-white">{t.footer.services}</h2>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}><Link className="hover:text-white" href={`/services/${s.slug}`}>{t.catalog[s.slug as keyof typeof t.catalog].title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-white">{t.footer.helpfulLinks}</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about">{t.footer.about}</Link></li>
            <li><Link className="hover:text-white" href="/services">{t.footer.allServices}</Link></li>
            <li><Link className="hover:text-white" href="/contact">{t.footer.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-white">{t.footer.contact}</h2>
          <p className="text-sm"><a href={telLink} className="hover:text-white">{site.phone}</a></p>
          <p className="mt-2 text-sm">{site.address.slice(1, 3).join(", ")}</p>
          {(facebook || instagram) && (
            <div className="mt-4 flex gap-3">
              {facebook && <a href={facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><FaFacebookF /></a>}
              {instagram && <a href={instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><FaInstagram /></a>}
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.name}. {t.footer.rights}
      </div>
    </footer>
  );
}
