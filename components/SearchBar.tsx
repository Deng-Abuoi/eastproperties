"use client";
import { useRouter } from "next/navigation";
import { Search, MapPin, Home, Tag } from "lucide-react";
import { useState, useRef } from "react";
import { LOCATIONS, PROPERTY_TYPES, LISTING_STATUS } from "@/lib/utils";
import CustomSelect from "./ui/CustomSelect";
import { motion } from "framer-motion";

export default function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (status) params.set("status", status);
    router.push(`/listings?${params.toString()}`);
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setBtnPos({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col md:flex-row gap-0 bg-surface border border-border shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
        <div className="flex-1 py-4 px-6 md:py-6">
          <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1 ml-1 font-bold">Location</div>
          <CustomSelect
            options={LOCATIONS.map(l => ({ label: l, value: l }))}
            value={location}
            onChange={setLocation}
            placeholder="Search Location"
            icon={<MapPin size={14} className="text-accent" />}
            triggerClassName="border-none bg-transparent p-0"
          />
        </div>

        <div className="w-px bg-border/40 hidden md:block my-6" />

        <div className="flex-1 py-4 px-6 md:py-6">
          <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1 ml-1 font-bold">Property Type</div>
          <CustomSelect
            options={PROPERTY_TYPES}
            value={type}
            onChange={setType}
            placeholder="All Types"
            icon={<Home size={14} className="text-accent" />}
            triggerClassName="border-none bg-transparent p-0"
          />
        </div>

        <div className="w-px bg-border/40 hidden md:block my-6" />

        <div className="flex-1 py-4 px-6 md:py-6">
          <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1 ml-1 font-bold">Listing Status</div>
          <CustomSelect
            options={LISTING_STATUS}
            value={status}
            onChange={setStatus}
            placeholder="Sale / Rent"
            icon={<Tag size={14} className="text-accent" />}
            triggerClassName="border-none bg-transparent p-0"
          />
        </div>

        <motion.button
          ref={btnRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{ x: btnPos.x, y: btnPos.y }}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
          type="submit"
          className="flex items-center justify-center gap-3 bg-accent text-accent-foreground px-12 py-8 md:py-6 hover:bg-accent-light transition-all duration-300 group relative overflow-hidden"
        >
          <Search size={20} className="group-hover:scale-110 transition-transform duration-500" />
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Search</span>
        </motion.button>
      </div>
    </form>
  );
}

