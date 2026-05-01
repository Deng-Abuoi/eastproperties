import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell or Rent Your Property | East Properties",
  description: "List your property with East Properties. We connect landlords and sellers with the right tenants and buyers across Nairobi.",
};

export default function SellPage() {
  return (
    <div className="bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-24">
        <div className="text-center mb-16">
          <p className="text-xs text-accent uppercase tracking-widest mb-3">Landlords & Sellers</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-text-base mb-6">
            List Your Property
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            We help property owners connect with serious tenants and buyers. Our process is simple - reach out and we'll handle the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {[
            {
              n: "01",
              title: "Contact Us",
              desc: "Reach out via WhatsApp or phone. Tell us about your property and what you're looking for.",
            },
            {
              n: "02",
              title: "We List It",
              desc: "We create the listing, photograph the property, and market it across our channels.",
            },
            {
              n: "03",
              title: "Get Matched",
              desc: "We connect you with qualified tenants and buyers. We handle negotiations too.",
            },
          ].map((step) => (
            <div key={step.n} className="bg-surface border border-border p-8">
              <p className="font-display text-6xl font-light text-border/30 mb-4">{step.n}</p>
              <h3 className="font-display text-2xl font-semibold text-text-base mb-3">{step.title}</h3>
              <p className="text-text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-secondary border border-border p-8 lg:p-12 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-text-base mb-4">Ready to List?</h2>
          <p className="text-text-muted mb-8">Contact us today and we'll have your property listed within 24 hours.</p>
          <a
            href="https://wa.me/254721137918?text=Hi, I have a property I'd like to list"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full bg-accent text-primary font-medium py-4 hover:bg-accent-light transition-colors duration-200 mb-4"
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </a>
          <a
            href="tel:0721137918"
            className="inline-flex items-center justify-center gap-2 w-full border border-accent text-accent font-medium py-4 hover:bg-accent hover:text-primary transition-colors duration-200"
          >
            <Phone size={20} />
            Call +254 721 137 918
          </a>
        </div>
      </div>
    </div>
  );
}
