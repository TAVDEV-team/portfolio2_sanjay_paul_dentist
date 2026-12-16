import { dictionaries, type Language } from "@/i18n/config";

// Single source of truth for clinic details. Edit here, every page updates.
export const site = {
  name: "Sanjoy Dental Care",
  url: "https://www.sanjoydentalcare.com",
  doctor: "Dr. Sanjoy Paul",
  degree: "BDS (Bachelor of Dental Surgery)",
  phone: "01828761849",
  tel: "+8801828761849",
  wa: "8801828761849",
  area: "Miabazar, Cumilla",
  address: ["Sanjoy Dental Care", "Beside Tarkari Bazar", "Miabazar, Cumilla", "Bangladesh"],
  hours: [
    ["Saturday", "10 AM – 8 PM"],
    ["Sunday", "10 AM – 8 PM"],
    ["Monday", "10 AM – 8 PM"],
    ["Tuesday", "10 AM – 8 PM"],
    ["Wednesday", "10 AM – 8 PM"],
    ["Thursday", "10 AM – 8 PM"],
    ["Friday", "3 PM – 8 PM"],
  ] as string[][],
  experience: "10+",
  patients: "5000+",
  mapSrc: "https://www.google.com/maps?q=Sanjoy+Dental+Care%2C+Tarkari+Bazar%2C+Miabazar%2C+Cumilla&output=embed",
  // Leave empty to hide the icon in the footer.
  social: { facebook: "", instagram: "" },
};

export const telLink = `tel:${site.tel}`;

/** WhatsApp link with a ready-made booking message. */
export function waLink(service?: string, language: Language = "bn") {
  const message = dictionaries[language].whatsapp;
  const text =
    `${message.greeting}\n\n` +
    `${message.name}: \n${message.service}: ${service ?? ""}\n${message.preferredTime}: `;
  return `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
}
