"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import CustomCheckbox from "./ui/CustomCheckbox";
import { motion, AnimatePresence } from "framer-motion";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterGroupProps {
  title: string;
  param: string;
  options: FilterOption[];
}

function FilterGroup({ title, param, options }: FilterGroupProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleChange = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = params.get(param)?.split(",").filter(Boolean) || [];

      if (current.includes(value)) {
        current.splice(current.indexOf(value), 1);
      } else {
        current.push(value);
      }

      if (current.length > 0) {
        params.set(param, current.join(","));
      } else {
        params.delete(param);
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, searchParams, pathname, param]
  );

  const selected = searchParams.get(param)?.split(",").filter(Boolean) || [];

  return (
    <div className="mb-8 last:mb-0">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] mb-5 font-bold">{title}</h4>
      <div className="space-y-4">
        {options.map((opt) => (
          <CustomCheckbox
            key={opt.value}
            checked={selected.includes(opt.value)}
            onChange={() => handleChange(opt.value)}
            label={opt.label}
          />
        ))}
      </div>
    </div>
  );
}

export default function ListingFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function clearFilters() {
    router.push(pathname, { scroll: false });
  }

  const hasFilters = searchParams.toString().length > 0;

  return (
    <aside className="lg:sticky lg:top-28">
      <button
        type="button"
        onClick={() => setMobileOpen((value) => !value)}
        className="lg:hidden w-full mb-6 flex items-center justify-between bg-surface border border-border px-6 py-4 transition-all hover:border-accent/40 group"
      >
        <span className="font-display text-2xl font-normal text-foreground">Filter Properties</span>
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-foreground group-hover:text-accent transition-colors">
          <SlidersHorizontal size={14} />
          {mobileOpen ? "Hide" : "Show"}
        </div>
      </button>

      <AnimatePresence>
        {(mobileOpen || typeof window !== "undefined" && window.innerWidth >= 1024) && (
          <motion.div
            initial={mobileOpen ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`${mobileOpen ? "block" : "hidden lg:block"} bg-surface border border-border p-8 shadow-2xl relative overflow-hidden`}
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-3xl -mr-12 -mt-12" />

            <div className="flex items-center justify-between mb-10 relative">
              <h3 className="font-display text-2xl font-light text-foreground">Filters</h3>
              {hasFilters && (
                <button 
                  onClick={clearFilters} 
                  className="flex items-center gap-1.5 text-[10px] text-accent uppercase tracking-widest hover:text-accent-light transition-colors"
                >
                  <X size={12} />
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-2">
              <FilterGroup title="Neighbourhood" param="location" options={[
                { label: "Lavington", value: "Lavington" },
                { label: "Kilimani", value: "Kilimani" },
                { label: "Kileleshwa", value: "Kileleshwa" },
                { label: "Karen", value: "Karen" },
                { label: "Runda", value: "Runda" },
                { label: "Westlands", value: "Westlands" },
              ]} />

              <div className="h-px bg-border/50 my-8" />

              <FilterGroup title="Property Type" param="type" options={[
                { label: "Apartment", value: "apartment" },
                { label: "Townhouse", value: "townhouse" },
                { label: "House", value: "house" },
                { label: "Commercial", value: "commercial" },
              ]} />

              <div className="h-px bg-border/50 my-8" />

              <FilterGroup title="Transaction" param="status" options={[
                { label: "To Let", value: "to-let" },
                { label: "For Sale", value: "for-sale" },
                { label: "Sale & Rent", value: "both" },
              ]} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}

