import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | East Properties",
  description: "Get in touch with East Properties. Call or WhatsApp us for enquiries about renting or buying property in Nairobi.",
};

export default function ContactPage() {
  return (
    <div className="bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-xs text-accent uppercase tracking-widest mb-3">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-6xl font-semibold text-text-base mb-6">Contact Us</h1>
            <p className="text-text-muted text-lg leading-relaxed mb-12">
              Ready to find your next home or list your property? Reach out to us directly. We respond quickly on WhatsApp and phone.
            </p>
            <div className="space-y-6 mb-12">
              <a href="tel:0721137918" className="flex items-center gap-4 group p-6 bg-surface border border-border hover:border-accent/30 transition-all duration-300">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center">
                  <Phone size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-xl text-text-base font-medium group-hover:text-accent transition-colors">+254 721 137 918</p>
                </div>
              </a>
              <a href="https://wa.me/254721137918" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-6 bg-surface border border-border hover:border-accent/30 transition-all duration-300">
                <div className="w-12 h-12 bg-green-500/10 flex items-center justify-center">
                  <MessageCircle size={24} className="text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-xl text-text-base font-medium group-hover:text-accent transition-colors">WhatsApp Us</p>
                </div>
              </a>
              <div className="flex items-center gap-4 p-6 bg-surface border border-border">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center">
                  <MapPin size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Location</p>
                  <p className="text-xl text-text-base font-medium">Nairobi, Kenya</p>
                </div>
              </div>
            </div>
            <p className="text-text-muted text-sm">Follow us: <span className="text-accent">@eastproperties1</span> on TikTok</p>
          </div>
          <div className="bg-surface border border-border p-8 lg:p-12">
            <h2 className="font-display text-3xl font-semibold text-text-base mb-6">Send Us a Message</h2>
            <p className="text-text-muted mb-8 leading-relaxed">The fastest way to reach us is via WhatsApp or phone. Click below to start a conversation - we usually respond within minutes.</p>
            <a href="https://wa.me/254721137918?text=Hi, I'd like to enquire about a property" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full bg-accent text-primary font-medium py-4 hover:bg-accent-light transition-colors duration-200 text-center mb-4">
              <MessageCircle size={20} /> Start WhatsApp Chat
            </a>
            <a href="tel:0721137918" className="inline-flex items-center justify-center gap-2 w-full border border-accent text-accent font-medium py-4 hover:bg-accent hover:text-primary transition-colors duration-200 text-center">
              <Phone size={20} /> Call +254 721 137 918
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
