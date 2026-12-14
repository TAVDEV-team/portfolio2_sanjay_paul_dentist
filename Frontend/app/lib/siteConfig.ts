// Single source of truth for clinic details. Edit here, every page updates.
export const site = {
  name: "Sanjoy Dental Care",
  doctor: "Dr. Sanjoy Paul",
  degree: "BDS (Bachelor of Dental Surgery)",
  phone: "01715353165",
  tel: "+8801715353165",
  wa: "8801715353165",
  area: "Banani, Dhaka",
  address: ["Sanjoy Dental Care", "House 45, Road 12", "Banani, Dhaka-1213", "Bangladesh"],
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
  mapSrc: "https://www.google.com/maps?q=banani+dhaka&output=embed",
  // Leave empty to hide the icon in the footer.
  social: { facebook: "", instagram: "" },
};

export const telLink = `tel:${site.tel}`;

/** WhatsApp link with a ready-made booking message. */
export function waLink(service?: string) {
  const text =
    `আসসালামু আলাইকুম ডাক্তার সাহেব, আমি সিরিয়াল বুক করতে চাই।\n\n` +
    `নাম: \nসেবা: ${service ?? ""}\nপছন্দের দিন ও সময়: `;
  return `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
}
