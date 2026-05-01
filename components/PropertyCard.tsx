import type { Listing } from "@/data/listings";
import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, MapPin, ArrowUpRight } from "lucide-react";
import { formatPrice, AMENITY_LABELS } from "@/lib/utils";
import { motion } from "framer-motion";

interface Props {
  listing: Listing;
}

const STATUS_LABELS: Record<string, string> = {
  "to-let": "To Let",
  "for-sale": "For Sale",
  both: "Sale & Rent",
};

const IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce4a6c25a118?w=800&q=80",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  "https://images.unsplash.com/photo-1600573472550-8099b5e0389a?w=800&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
];

export default function PropertyCard({ listing }: Props) {
  const statusLabel = STATUS_LABELS[listing.status];
  const imageUrl = IMAGES[parseInt(listing.id) % IMAGES.length];

  return (
    <Link href={`/listings/${listing.id}`} className="group block relative">
      <div className="bg-surface border border-border/40 overflow-hidden transition-all duration-700 hover:border-accent/40 shadow-sm hover:shadow-2xl hover:shadow-accent/5">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={imageUrl}
            alt={listing.title}
            width={800}
            height={600}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />

          <div className="absolute top-4 left-4">
            <span className="text-[9px] tracking-[0.2em] text-accent-foreground font-bold px-4 py-2 bg-accent uppercase">
              {statusLabel}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <MapPin size={12} className="text-accent" />
              <span className="text-[10px] font-bold tracking-widest uppercase drop-shadow-sm">{listing.location}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center group-hover:bg-accent group-hover:text-background transition-all duration-500">
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-display text-2xl font-normal text-foreground group-hover:text-accent transition-colors duration-500 leading-tight flex-1 mr-4">
              {listing.title}
            </h3>
          </div>

          <p className="font-display text-3xl text-accent mb-6 tracking-tight">
            {formatPrice(listing.price, listing.currency)}
            {listing.status === "to-let" && <span className="text-xs font-body text-muted-foreground ml-2 tracking-widest uppercase">/ month</span>}
          </p>

          <div className="flex items-center gap-6 text-muted-foreground text-[10px] uppercase tracking-[0.2em] mb-6 font-bold">
            {listing.bedrooms > 0 && (
              <span className="flex items-center gap-2"><BedDouble size={14} className="text-accent/60" />{listing.bedrooms} Beds</span>
            )}
            {listing.bathrooms > 0 && (
              <span className="flex items-center gap-2"><Bath size={14} className="text-accent/60" />{listing.bathrooms} Baths</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {listing.amenities.slice(0, 3).map((a) => (
              <span key={a} className="text-[8px] text-muted-foreground border border-border/60 px-3 py-1 tracking-[0.1em] uppercase font-bold bg-background/50">
                {AMENITY_LABELS[a] || a}
              </span>
            ))}
            {listing.amenities.length > 3 && (
              <span className="text-[8px] text-muted-foreground border border-border/60 px-3 py-1 tracking-[0.1em] uppercase font-bold bg-background/50">
                +{listing.amenities.length - 3} More
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

