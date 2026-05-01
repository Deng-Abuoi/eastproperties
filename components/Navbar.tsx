"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/listings", label: "Listings" },
  { href: "/sell", label: "Sell / Rent" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background border-b border-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-3 group relative">
            <div className="w-10 h-10 flex items-center justify-center border border-accent transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-accent group-hover:text-background">
              <span className="font-display text-xl font-medium leading-none tracking-tighter">E</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-medium text-foreground tracking-tighter leading-none">EAST</span>
              <span className="font-display text-[10px] font-light text-accent tracking-[0.4em] leading-tight">PROPERTIES</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-[10px] text-muted-foreground hover:text-accent tracking-[0.2em] uppercase transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="tel:0721137918"
              className="flex items-center gap-2 font-body text-[10px] bg-accent text-accent-foreground px-6 py-3 hover:bg-accent-light tracking-[0.2em] uppercase transition-all duration-300"
            >
              <Phone size={12} />
              Book Viewing
            </Link>
          </nav>

          <button
            className="lg:hidden text-foreground p-2 hover:text-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-0 bg-background z-[-1] transition-all duration-500 flex flex-col items-center justify-center gap-8",
          mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="font-display text-4xl text-foreground hover:text-accent tracking-tight transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <a
          href="tel:0721137918"
          onClick={() => setMobileOpen(false)}
          className="font-body text-xs bg-accent text-accent-foreground px-10 py-4 tracking-[0.2em] uppercase mt-4"
        >
          Call Us Now
        </a>
      </div>
    </header>
  );
}

