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
  title: { default: `${site.name} | ${site.doctor}, ${site.area}`, template: `%s | ${site.name}` },
  description: `${site.doctor} (BDS) provides root canal, extraction, scaling, fillings, crowns and dentures in ${site.area}. Book your serial on WhatsApp.`,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const storedLanguage = cookieStore.get("language")?.value;
  const initialLanguage = isLanguage(storedLanguage) ? storedLanguage : defaultLanguage;

  return (
    <html lang={initialLanguage}>
      <body className={`${jakarta.variable} ${bangla.variable} pb-16 antialiased md:pb-0`}>
        <LanguageProvider initialLanguage={initialLanguage}>
          {children}
          <MobileBottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
