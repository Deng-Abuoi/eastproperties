"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { listings } from "@/data/listings";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import { motion } from "framer-motion";

const HERO_IMAGE = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80";

const categories = [
  { label: "Furnished", desc: "Move-in ready", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80" },
  { label: "Unfurnished", desc: "Make it yours", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80" },
  { label: "Commercial", desc: "Prime spaces", image: "https://images.unsplash.com/photo-1497366216548-37526070297c7?w=600&q=80" },
  { label: "Houses", desc: "Standalone homes", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80" },
];

const steps = [
  { n: "01", title: "Browse", desc: "Explore our curated selection of prime properties across Nairobi's best neighbourhoods." },
  { n: "02", title: "Enquire", desc: "Reach out via WhatsApp or phone. We'll match you with the right property." },
  { n: "03", title: "Move In", desc: "Secure your new home with transparent terms and a straightforward process." },
];

const testimonials = [
  { quote: "East Properties made finding our Lavington apartment effortless. Professional, responsive, and they actually listened to what we needed.", name: "Wanjiku M.", location: "Lavington tenant" },
  { quote: "They listed our Kileleshwa unit and had a tenant within two weeks. Clear communication all the way through.", name: "David K.", location: "Property owner" },
];

export default function HomePage() {
  const featured = listings.filter((l) => l.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={HERO_IMAGE} alt="Luxury property" fill className="object-cover" priority quality={90} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-transparent h-32" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <p className="text-xs text-accent uppercase tracking-[0.3em] mb-6">Nairobi, Kenya</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-normal text-foreground mb-6 leading-[1] tracking-tight drop-shadow-md">
              Premium<br />
              <span className="text-accent">Properties</span>
            </h1>
            <p className="text-lg text-foreground max-w-md mb-10 leading-relaxed drop-shadow-sm font-medium">
              We connect you with the finest residential and commercial listings across Lavington, Kilimani, Karen, and Nairobi's most sought-after neighbourhoods.
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-5 h-8 border border-border rounded-full flex justify-center pt-2">
            <div className="w-0.5 h-2 bg-accent rounded-full" />
          </div>
        </div>
      </section>

      {/* Floating Search Bar */}
      <div className="relative z-30 -mt-16 max-w-5xl mx-auto px-6 lg:px-8">
        <SearchBar />
      </div>

      {/* Stats Bar */}
      <section className="bg-surface py-16 border-b border-border/50 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
            <div className="flex flex-col gap-1">
              <span className="font-display text-4xl text-accent">24.4K+</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Followers</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-border/30 pl-12 hidden md:flex">
              <span className="font-display text-4xl text-accent">281K+</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Likes</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-border/30 pl-12">
              <span className="font-display text-4xl text-accent">15+</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Locations</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-border/30 pl-12 hidden md:flex">
              <span className="font-display text-4xl text-accent">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Premium</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 bg-background relative overflow-hidden">
        {/* Subtle background text */}
        <div className="absolute top-20 -left-20 font-display text-[20rem] text-surface-hover/20 pointer-events-none select-none leading-none">EAST</div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <p className="text-[10px] text-accent uppercase tracking-[0.4em] mb-4 font-bold">The Collection</p>
              <h2 className="font-display text-5xl md:text-6xl font-light text-foreground leading-[1.1] tracking-tight">
                Featured Properties
              </h2>
            </div>
            <Link href="/listings" className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-all duration-500">
              Explore All Listings
              <div className="w-12 h-px bg-border group-hover:bg-accent group-hover:w-16 transition-all duration-500" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featured.map((l, i) => (
              <div key={l.id}>
                <PropertyCard listing={l} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Categories (Visual Grid) */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-center">
              <p className="text-[10px] text-accent uppercase tracking-[0.4em] mb-6 font-bold">Categories</p>
              <h2 className="font-display text-5xl font-light text-foreground mb-8 leading-tight tracking-tight">
                Find Your Perfect Space
              </h2>
              <p className="text-muted-foreground leading-relaxed font-light mb-10">
                Whether you're looking for a furnished luxury apartment or a prime commercial space, we have the right property for you.
              </p>
              <Link href="/listings" className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-accent font-bold group">
                Browse All categories
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map((cat, i) => (
                <Link key={cat.label} href={`/listings?type=${cat.label.toLowerCase()}`} className="group relative aspect-video overflow-hidden border border-border/30">
                  <Image src={cat.image} alt={cat.label} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <h3 className="font-display text-3xl text-foreground mb-2 group-hover:text-accent transition-colors">{cat.label}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-foreground font-medium">{cat.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-40 overflow-hidden bg-background">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] -mr-64 -mt-64" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -ml-64 -mb-64" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display text-5xl md:text-7xl font-light text-foreground mb-12 tracking-tight">
            Ready to Find Your <br /><span className="italic text-accent">New Beginning?</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a
              href="https://wa.me/254721137918"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-accent text-accent-foreground px-12 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-accent-light transition-all duration-500 shadow-xl shadow-accent/10"
            >
              <MessageCircle size={16} />
              Enquire via WhatsApp
            </a>
            <Link
              href="/listings"
              className="flex items-center gap-4 border border-border px-12 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:border-accent transition-all duration-500"
            >
              View All Listings
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

