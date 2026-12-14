import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "@/app/lib/siteConfig";

type Props = { service?: string; label?: string; className?: string };

/** Opens WhatsApp with a pre-filled serial-booking message. */
export default function BookButton({ service, label = "Book serial on WhatsApp", className = "btn btn-gold" }: Props) {
  return (
    <a href={waLink(service)} target="_blank" rel="noopener noreferrer" className={className}>
      <FaWhatsapp className="h-5 w-5" aria-hidden /> {label}
    </a>
  );
}
