import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory">
      <div className="container-shell grid gap-14 py-20 md:grid-cols-[1.2fr_.8fr] md:py-28">
        <div>
          <p className="eyebrow text-sand">Have a space in mind?</p>
          <h2 className="font-display mt-5 max-w-2xl text-5xl leading-[.98] md:text-7xl">
            Let&apos;s make it <em className="text-sand">feel like yours.</em>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/65">
            Interior design, custom wall art, murals and execution in Bhubaneswar, Odisha. Share your brief to start a tailored quotation.
          </p>
          <Link href="/request-consultation" className="mt-7 inline-flex items-center gap-3 border-b border-sand/60 pb-3 text-xs uppercase tracking-[.16em] transition hover:text-sand">
            Request a consultation <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="grid content-end gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow text-sand">Explore</p>
            <div className="mt-5 grid gap-3 text-sm text-white/75">
              <Link href="/services">Services</Link>
              <Link href="/collections">Collections</Link>
              <Link href="/projects">Our work</Link>
              <Link href="/process">Process</Link>
              <Link href="/interior-design-bhubaneswar">Bhubaneswar studio</Link>
              <Link href="/journal">Journal</Link>
              <Link href="/faq">FAQ</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow text-sand">Location</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/75"><MapPin size={15} /> Bhubaneswar, Odisha</p>
            <p className="mt-3 text-xs leading-6 text-white/45">Official studio address and social links will be published after verification.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm text-white/50"><Instagram size={15} /> Social profile pending</span>
          </div>
        </div>
      </div>
      <div className="container-shell flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-[10px] uppercase tracking-[.15em] text-white/45 sm:flex-row">
        <span>© {new Date().getFullYear()} Utkala Wall Arts</span>
        <span>Interior Design · Bhubaneswar, Odisha</span>
      </div>
    </footer>
  );
}
