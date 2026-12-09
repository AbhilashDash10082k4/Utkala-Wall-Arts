"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/collections", label: "Collections" },
  { href: "/projects", label: "Our work" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  function onMagnetMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ctaRef.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(-10, Math.min(10, (e.clientX - (rect.left + rect.width / 2)) * 0.24));
    const y = Math.max(-8, Math.min(8, (e.clientY - (rect.top + rect.height / 2)) * 0.24));
    el.style.transform = `translate3d(${x}px, ${y - 3}px, 0)`;
  }

  function onMagnetLeave() {
    if (ctaRef.current) ctaRef.current.style.transform = "";
  }

  return (
    <header data-hero-nav className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="container-shell flex h-[82px] items-center justify-between border-b border-white/20">
        <Link href="/" className="group flex items-center gap-3" aria-label="Utkala Wall Arts home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 font-display text-xl">U</span>
          <span className="leading-tight">
            <span className="block font-display text-[21px] tracking-wide">UTKALA</span>
            <span className="block text-[8px] tracking-[.32em]">WALL ARTS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link text-[11px] uppercase tracking-[.16em]">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          ref={ctaRef}
          href="/request-consultation"
          onMouseMove={onMagnetMove}
          onMouseLeave={onMagnetLeave}
          className="magnetic-btn hidden items-center gap-3 border border-white/60 px-5 py-3 text-[10px] uppercase tracking-[.16em] hover:bg-white hover:text-charcoal md:inline-flex"
        >
          Start a project <ArrowUpRight size={14} />
        </Link>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="absolute inset-x-0 top-[82px] grid gap-5 bg-charcoal px-6 py-8 md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-xs uppercase tracking-[.18em]">
              {link.label}
            </Link>
          ))}
          <Link href="/request-consultation" onClick={() => setOpen(false)} className="text-xs uppercase tracking-[.18em]">
            Start a project ↗
          </Link>
        </nav>
      )}
    </header>
  );
}
