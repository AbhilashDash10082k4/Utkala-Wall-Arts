import { ArrowUpRight, Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory">
      <div className="container-shell grid gap-14 py-20 md:grid-cols-[1.2fr_.8fr] md:py-28">
        <div>
          <p className="eyebrow text-sand">Have a space in mind?</p>
          <h2 className="font-display mt-5 max-w-2xl text-5xl leading-[.98] md:text-7xl">Let’s make it <em className="text-sand">feel like yours.</em></h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/65">Tell us what you are planning. Our consultation and quotation channel will be connected here once the company’s verified phone number or email is added.</p>
          <span className="mt-7 inline-flex items-center gap-3 border-b border-sand/60 pb-3 text-xs uppercase tracking-[.16em]">Enquiry channel to be configured <ArrowUpRight size={15}/></span>
        </div>
        <div className="grid content-end gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow text-sand">Explore</p>
            <div className="mt-5 grid gap-3 text-sm text-white/75">
              <a href="#services">Services</a><a href="#collections">Collections</a><a href="#projects">Our work</a><a href="#about">About us</a>
            </div>
          </div>
          <div>
            <p className="eyebrow text-sand">Location</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/75"><MapPin size={15} /> Bhubaneswar, Odisha</p>
            <p className="mt-3 text-xs leading-6 text-white/45">Official address and social links will be published after verification.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm text-white/50"><Instagram size={15} /> Social profile pending</span>
          </div>
        </div>
      </div>
      <div className="container-shell flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-[10px] uppercase tracking-[.15em] text-white/45 sm:flex-row">
        <span>© {new Date().getFullYear()} Utkala Wall Arts</span><span>Thoughtful spaces. Distinctive expressions.</span>
      </div>
    </footer>
  );
}
