"use client";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FaTooth } from "react-icons/fa";
import { site, waLink } from "@/app/lib/siteConfig";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="wrap flex items-center justify-between py-3" aria-label="Main">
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
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-dark !py-2 !text-sm">
            Book Now
          </a>
        </div>

        <button
          className="p-2 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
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
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-2">
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
