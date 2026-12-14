import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { telLink, waLink } from "@/app/lib/siteConfig";

export default function MobileBottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-2 md:hidden">
      <a href={telLink} className="btn btn-line !py-3">
        <FaPhoneAlt aria-hidden /> Call
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold !py-3">
        <FaWhatsapp className="h-5 w-5" aria-hidden /> Book serial
      </a>
    </div>
  );
}
