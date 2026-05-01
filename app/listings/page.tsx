"use client";
import { useSearchParams } from "next/navigation";
import { listings } from "@/data/listings";
import type { Listing } from "@/data/listings";
import PropertyCard from "@/components/PropertyCard";
import ListingFilters from "@/components/ListingFilters";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function ListingsContent() {
  const searchParams = useSearchParams();

  let filtered: Listing[] = [...listings];

  if (searchParams.has("location")) {
    const locs = searchParams.get("location")?.split(",").filter(Boolean) || [];
    filtered = filtered.filter((l) => locs.includes(l.location));
  }
  if (searchParams.has("type")) {
    const types = searchParams.get("type")?.split(",").filter(Boolean) || [];
    filtered = filtered.filter((l) => types.includes(l.type));
  }
  if (searchParams.has("status")) {
    const statuses = searchParams.get("status")?.split(",").filter(Boolean) || [];
    filtered = filtered.filter((l) => statuses.includes(l.status));
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-light text-foreground tracking-tight">All Listings</h1>
            <p className="text-xs text-muted-foreground mt-2">{filtered.length} propert{filtered.length !== 1 ? "ies" : "y"} found</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <ListingFilters />
          </aside>
          <div className="lg:col-span-3">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((l) => (
                  <PropertyCard key={l.id} listing={l} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-surface border border-border">
                <p className="font-display text-3xl text-foreground/60 mb-4">No properties found</p>
                <p className="text-sm text-muted mb-6">Try adjusting your filters</p>
                <Link href="/listings" className="text-xs text-accent hover:text-foreground transition-colors uppercase tracking-wide">Clear all filters</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={<div className="bg-background min-h-screen pt-24 pb-20 text-center"><p className="text-muted">Loading...</p></div>}>
      <ListingsContent />
    </Suspense>
  );
}
