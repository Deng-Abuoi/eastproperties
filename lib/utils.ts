import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency: string = "KES"): string {
  const formatted = amount.toLocaleString("en-KE");
  return `${currency} ${formatted}`;
}

export function formatWhatsAppLink(message: string): string {
  return `https://wa.me/254721137918?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINK = "https://wa.me/254721137918";
export const PHONE_DISPLAY = "+254 721 137 918";

export const AMENITY_LABELS: Record<string, string> = {
  pool: "Pool",
  gym: "Gym",
  generator: "Generator",
  lift: "Lift",
  borehole: "Borehole",
  cctv: "CCTV",
  parking: "Parking",
  dsq: "DSQ",
};

export const LOCATIONS = [
  "Lavington",
  "Kilimani",
  "Kileleshwa",
  "Karen",
  "Runda",
  "Riverside Drive",
  "Westlands",
  "Upperhill",
  "Ngara",
  "Safari Park",
  "Nyari",
] as const;

export const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "townhouse", label: "Townhouse" },
  { value: "house", label: "House" },
  { value: "commercial", label: "Commercial" },
  { value: "plot", label: "Plot" },
] as const;

export const LISTING_STATUS = [
  { value: "to-let", label: "To Let" },
  { value: "for-sale", label: "For Sale" },
  { value: "both", label: "Sale & Rent" },
] as const;
