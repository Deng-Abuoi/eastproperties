import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About East Properties | Nairobi Property Agency",
  description: "East Properties is a Nairobi-based property agency specialising in residential and commercial listings across Lavington, Kilimani, Karen, and prime Nairobi neighbourhoods.",
};

export default function AboutPage() {
  return (
    <div className="bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-xs text-accent uppercase tracking-widest mb-3">Our Story</p>
            <h1 className="font-display text-5xl md:text-6xl font-semibold text-text-base mb-6">
              About East Properties
            </h1>
            <p className="text-text-muted text-lg leading-relaxed mb-6">
              East Properties is a Nairobi-based property agency dedicated to connecting people with the finest residential and commercial properties across the city's most sought-after neighbourhoods.
            </p>
            <p className="text-text-muted text-lg leading-relaxed mb-6">
              From Lavington to Kilimani, Karen to Runda, we cover the neighbourhoods that matter. Our approach is straightforward - no fluff, no jargon, just a knowledgeable team that understands Nairobi's property market inside out.
            </p>
            <p className="text-text-muted text-lg leading-relaxed">
              Whether you're a tenant, buyer, landlord, or seller - we're here to make the process simple and transparent.
            </p>
          </div>

          <div className="bg-surface border border-border p-8 lg:p-12">
            <h2 className="font-display text-3xl font-semibold text-text-base mb-8">What We Stand For</h2>
            <div className="space-y-6">
              {[
                { title: "Honesty", desc: "Clear communication and transparent terms on every listing." },
                { title: "Quality", desc: "We only list properties we'd recommend to our own families." },
                { title: "Reach", desc: "Strong presence across TikTok and social channels connecting us with serious clients." },
                { title: "Speed", desc: "Fast responses, quick viewings, and efficient negotiations." },
              ].map((val) => (
                <div key={val.title} className="border-l-2 border-accent pl-6">
                  <h3 className="font-display text-xl font-semibold text-text-base mb-1">{val.title}</h3>
                  <p className="text-text-muted text-sm">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center bg-secondary border border-border p-12">
          <p className="text-xs text-accent uppercase tracking-widest mb-3">Connect With Us</p>
          <h2 className="font-display text-4xl font-semibold text-text-base mb-6">Get in Touch</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/254721137918"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-primary font-medium px-8 py-4 hover:bg-accent-light transition-colors duration-200"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
            <a
              href="tel:0721137918"
              className="inline-flex items-center gap-2 border border-accent text-accent font-medium px-8 py-4 hover:bg-accent hover:text-primary transition-colors duration-200"
            >
              <Phone size={20} />
              Call +254 721 137 918
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
