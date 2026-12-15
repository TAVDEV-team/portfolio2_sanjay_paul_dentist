"use client";
import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";

type Props = { service?: string; label?: string; className?: string };

/** Opens WhatsApp with a pre-filled serial-booking message. */
export default function BookButton({ service, label, className = "btn btn-gold" }: Props) {
  const { dictionary: t, language } = useLanguage();
  return (
    <a href={waLink(service, language)} target="_blank" rel="noopener noreferrer" className={className}>
      <FaWhatsapp className="h-5 w-5" aria-hidden /> {label ?? t.buttons.bookSerial}
    </a>
  );
}
