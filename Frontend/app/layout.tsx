import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import MobileBottomNav from "@/components/MobileBottomNav";
import { site } from "@/app/lib/siteConfig";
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${bangla.variable} pb-16 antialiased md:pb-0`}>
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
