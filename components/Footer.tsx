import Link from "next/link";
import { WHATSAPP_LINK, PHONE_DISPLAY } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/sell", label: "Sell / Rent" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground border-0 border-t border-white/10">
      <div className="max-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 flex items-center justify-center border border-white/20">
                <span className="font-display text-lg font-medium text-white leading-none tracking-tight">E</span>
              </div>
              <div className="flex items-baseline">
                <span className="font-display text-lg font-medium text-white tracking-tight">East</span>
                <span className="font-display text-lg font-light text-white/50 tracking-tight ml-1">Properties</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-5 max-w-64">
              Nairobi&apos;s premier property agency. We connect you with the best residential and commercial listings across the city&apos;s most sought-after neighbourhoods.
            </p>
            <p className="text-sm text-white/70 font-medium">
              <a href="tel:07" className="hover:text-accent transition-colors">{PHONE_DISPLAY}</a>
            </p>
          </div>

          <div>
            <h4 className="text-2xs text-white/30 uppercase tracking-widest mb-5">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-2xs text-white/30 uppercase tracking-widest mb-5">Get in Touch</h4>
            <p className="text-sm text-white/50 mb-4">
              Ready to find your next home or list your property?
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium bg-white text-foreground px-5 py-2.5 hover:bg-accent transition-colors">
              WhatsApp Us
            </a>
            <p className="text-xs text-white/30 mt-4">@eastproperties1</p>
          </div>
        </div>

        <div className="border-0 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/30">
            {new Date().getFullYear()} East Properties. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Prime properties across Nairobi
          </p>
        </div>
      </div>
    </footer>
  );
}
