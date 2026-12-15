"use client";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FaTooth } from "react-icons/fa";
import { site, waLink } from "@/app/lib/siteConfig";
import { useLanguage } from "@/i18n/LanguageProvider";
import { isLanguage } from "@/i18n/config";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { dictionary: t, language, setLanguage } = useLanguage();
  const links = [
    { href: "/services", label: t.nav.services },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];
  const languageSelect = (
    <select
      aria-label={t.nav.language}
      className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-ink"
      value={language}
      onChange={(event) => {
        if (isLanguage(event.target.value)) setLanguage(event.target.value);
      }}
    >
      <option value="bn">বাংলা</option>
      <option value="en">English</option>
    </select>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="wrap flex items-center justify-between py-3" aria-label={t.nav.main}>
        <Link href="/" className="flex items-center gap-2.5 font-bold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
            <FaTooth aria-hidden />
          </span>
          <span className="text-lg tracking-tight">{site.name}</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand">
              {l.label}
            </Link>
          ))}
          <a href={waLink(undefined, language)} target="_blank" rel="noopener noreferrer" className="btn btn-dark !py-2 !text-sm">
            {t.nav.bookNow}
          </a>
          {languageSelect}
        </div>

        <button
          className="p-2 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="wrap flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-medium text-ink hover:bg-mist">
                {l.label}
              </Link>
            ))}
            <a href={waLink(undefined, language)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-2">
              {t.nav.bookNow}
            </a>
            <div className="mt-2">{languageSelect}</div>
          </div>
        </div>
      )}
    </header>
  );
}
