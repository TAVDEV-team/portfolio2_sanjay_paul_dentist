import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import MobileBottomNav from "@/components/MobileBottomNav";
import { site } from "@/app/lib/siteConfig";
import LanguageProvider from "@/i18n/LanguageProvider";
import { defaultLanguage, isLanguage } from "@/i18n/config";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const bangla = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Dentist in ${site.area} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.doctor} (BDS) offers dental care including root canal treatment, tooth extraction, scaling, fillings, crowns and dentures in ${site.area}. Contact the clinic to book.`,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "bn_BD",
    title: `Dentist in ${site.area} | ${site.name}`,
    description: `${site.doctor} (BDS) offers dental care in ${site.area}. Contact the clinic to book.`,
    images: [{ url: "/sanjoy2.jpg", alt: site.doctor }],
  },
  twitter: {
    card: "summary",
    title: `Dentist in ${site.area} | ${site.name}`,
    description: `${site.doctor} (BDS) offers dental care in ${site.area}. Contact the clinic to book.`,
    images: ["/sanjoy2.jpg"],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const storedLanguage = cookieStore.get("language")?.value;
  const initialLanguage = isLanguage(storedLanguage) ? storedLanguage : defaultLanguage;

  return (
    <html lang={initialLanguage}>
      <body className={`${jakarta.variable} ${bangla.variable} pb-16 antialiased md:pb-0`}>
        <LanguageProvider initialLanguage={initialLanguage}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Dentist",
                "@id": `${site.url}/#dentist`,
                name: site.name,
                url: site.url,
                telephone: site.tel,
                description: `${site.doctor} (BDS) provides dental care in ${site.area}.`,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: site.address[1],
                  addressLocality: "Miabazar",
                  addressRegion: "Cumilla",
                  addressCountry: "BD",
                },
                areaServed: { "@type": "City", name: "Cumilla" },
                openingHoursSpecification: site.hours.map(([day, range]) => {
                  const [opens, closes] = range.split("–").map((time) => {
                    const match = /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i.exec(time.trim());
                    if (!match) throw new Error(`Invalid opening hours: ${time}`);
                    const hour =
                      (Number(match[1]) % 12) + (match[3].toUpperCase() === "PM" ? 12 : 0);
                    return `${String(hour).padStart(2, "0")}:${match[2] ?? "00"}`;
                  });
                  return {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: `https://schema.org/${day}`,
                    opens,
                    closes,
                  };
                }),
              }).replace(/</g, "\\u003c"),
            }}
          />
          {children}
          <MobileBottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
