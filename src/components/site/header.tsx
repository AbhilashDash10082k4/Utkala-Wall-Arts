"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#collections", label: "Collections" },
  { href: "#projects", label: "Our work" },
  { href: "#about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="container-shell flex h-[82px] items-center justify-between border-b border-white/20">
        <Link href="/" className="group flex items-center gap-3" aria-label="Utkala Wall Arts home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 font-display text-xl">U</span>
          <span className="leading-tight">
            <span className="block font-display text-[21px] tracking-wide">UTKALA</span>
            <span className="block text-[8px] tracking-[.32em]">WALL ARTS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href} className="text-[11px] uppercase tracking-[.16em] text-white/80 transition hover:text-white">{link.label}</a>)}
        </nav>
        <a href="#contact" className="hidden items-center gap-3 border border-white/60 px-5 py-3 text-[10px] uppercase tracking-[.16em] transition hover:bg-white hover:text-charcoal md:flex">
          Start a project <ArrowUpRight size={14} />
        </a>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="absolute inset-x-0 top-[82px] grid gap-5 bg-charcoal px-6 py-8 md:hidden" aria-label="Mobile navigation">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-xs uppercase tracking-[.18em]">{link.label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className="text-xs uppercase tracking-[.18em]">Start a project ↗</a>
      </nav>}
    </header>
  );
}
