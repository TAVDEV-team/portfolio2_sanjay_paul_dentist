"use client";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { telLink, waLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function MobileBottomNav() {
  const { dictionary: t, language } = useLanguage();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-2 md:hidden">
      <a href={telLink} className="btn btn-line !py-3">
        <FaPhoneAlt aria-hidden /> {t.buttons.call}
      </a>
      <a href={waLink(undefined, language)} target="_blank" rel="noopener noreferrer" className="btn btn-gold !py-3">
        <FaWhatsapp className="h-5 w-5" aria-hidden /> {t.buttons.bookSerial}
      </a>
    </div>
  );
}
