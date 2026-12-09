import { ArrowUpRight, Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory">
      <div className="container-shell grid gap-14 py-20 md:grid-cols-[1.2fr_.8fr] md:py-28">
        <div>
          <p className="eyebrow text-sand">Have a space in mind?</p>
          <h2 className="font-display mt-5 max-w-2xl text-5xl leading-[.98] md:text-7xl">Let’s make it <em className="text-sand">feel like yours.</em></h2>
          <a href="mailto:hello@utkalawallarts.com?subject=Project%20enquiry" className="mt-9 inline-flex items-center gap-4 border-b border-sand/60 pb-3 text-sm">Start a conversation <ArrowUpRight size={17} /></a>
          <p className="mt-4 max-w-md text-xs leading-6 text-white/45">Replace this placeholder email with the company’s verified contact before launch.</p>
        </div>
        <div className="grid content-end gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow text-sand">Explore</p>
            <div className="mt-5 grid gap-3 text-sm text-white/75">
              <a href="#services">Services</a><a href="#collections">Collections</a><a href="#projects">Projects</a><a href="#about">About us</a>
            </div>
          </div>
          <div>
            <p className="eyebrow text-sand">Find us</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/75"><MapPin size={15} /> Bhubaneswar, Odisha</p>
            <a href="#" aria-label="Instagram profile placeholder" className="mt-4 inline-flex items-center gap-2 text-sm text-white/75"><Instagram size={15} /> Instagram <ArrowUpRight size={13}/></a>
          </div>
        </div>
      </div>
      <div className="container-shell flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-[10px] uppercase tracking-[.15em] text-white/45 sm:flex-row">
        <span>© {new Date().getFullYear()} Utkala Wall Arts</span><span>Thoughtful spaces. Distinctive expressions.</span>
      </div>
    </footer>
  );
}
