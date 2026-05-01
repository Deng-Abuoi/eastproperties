import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { listings } from "@/data/listings";
import PropertyCard from "@/components/PropertyCard";
import { BedDouble, Bath, Car, ArrowLeft, MapPin, Check } from "lucide-react";
import { formatPrice, AMENITY_LABELS, formatWhatsAppLink } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return listings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = listings.find((l) => l.id === params.id);
  if (!listing) return {};
  return {
    title: `${listing.title} - ${listing.location} | East Properties`,
    description: listing.description,
  };
}

const STATUS_LABELS: Record<string, string> = {
  "to-let": "To Let",
  "for-sale": "For Sale",
  both: "Sale & Rent",
};

const IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
];

export default function ListingDetailPage({ params }: Props) {
  const listing = listings.find((l) => l.id === params.id);
  if (!listing) notFound();

  const statusLabel = STATUS_LABELS[listing.status];
  const imageUrl = IMAGES[parseInt(listing.id) % IMAGES.length];
  const whatsappMessage = `Hi, I'm interested in the ${listing.title} in ${listing.location} (Ref: ${listing.id})`;
  const similar = listings.filter((l) => l.id !== listing.id && l.location === listing.location).slice(0, 3);

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-24">
        <Link href="/listings" className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors duration-300 mb-8 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs uppercase tracking-wide">Back to Listings</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
          <div className="order-2 lg:order-1 lg:col-span-3 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
            <Image src={imageUrl} alt={listing.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 60vw" />
            <div className="absolute top-3 left-3">
              <span className="font-body text-[9px] tracking-widest text-foreground font-medium px-3 py-1 bg-white uppercase border border-border">{statusLabel}</span>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-2 space-y-6">
            <div className="bg-surface border border-border p-6">
              <p className="flex items-center gap-2 text-muted mb-2">
                <MapPin size={14} className="text-accent" />
                <span className="text-xs uppercase tracking-wide">{listing.location}, Nairobi</span>
              </p>
              <h1 className="font-display text-3xl md:text-4xl font-normal text-foreground mb-4 tracking-tight">{listing.title}</h1>
              <p className="font-display text-3xl font-medium text-accent mb-2">{formatPrice(listing.price, listing.currency)}</p>
              {listing.status === "to-let" && <span className="text-sm font-body text-foreground ml-1">/mo</span>}
              {listing.status === "both" && listing.rentalPrice && (
                <p className="font-display text-xl text-foreground mb-4">Or {formatPrice(listing.rentalPrice, listing.currency)}/mo to rent</p>
              )}
              <div className="flex items-center gap-6 text-foreground border-t border-border pt-4 mt-4">
                {listing.bedrooms > 0 && <span className="flex items-center gap-2 text-sm font-medium"><BedDouble size={16} /><span>{listing.bedrooms} Beds</span></span>}
                {listing.bathrooms > 0 && <span className="flex items-center gap-2 text-sm font-medium"><Bath size={16} /><span>{listing.bathrooms} Baths</span></span>}
                {listing.amenities.includes("parking") && <span className="flex items-center gap-2 text-sm font-medium"><Car size={16} /><span>Parking</span></span>}
              </div>
            </div>
            <a href={formatWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-foreground text-surface font-bold py-4 hover:bg-accent hover:text-foreground transition-all duration-300 text-center uppercase tracking-widest text-xs">
              Enquire on WhatsApp
            </a>
            <p className="text-xs text-foreground text-center font-medium">Or call us: +254 721 137 918</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20 border-t border-border pt-16">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-normal text-foreground mb-6 tracking-tight uppercase">About This Property</h2>
            <p className="text-foreground leading-relaxed text-lg font-normal">{listing.description}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-foreground mb-6 tracking-tight uppercase">Amenities</h2>
            <div className="grid grid-cols-2 gap-y-4">
              {listing.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-5 h-5 flex items-center justify-center border border-border">
                    <Check size={10} className="text-accent" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest">{AMENITY_LABELS[a] || a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="border-t border-border pt-20">
            <h2 className="font-display text-3xl font-normal text-foreground mb-12 tracking-tight">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((l) => <PropertyCard key={l.id} listing={l} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
