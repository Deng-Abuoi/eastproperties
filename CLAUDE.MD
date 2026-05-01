# East Properties – Website Project

## Project Overview

Build a modern, high-end real estate website for **East Properties**, a Nairobi-based property agency specialising in residential and commercial listings across prime Nairobi neighbourhoods. The site should feel premium, trustworthy, and conversion-focused — designed for both property buyers/renters and landlords.

**Contact:** 0721137918  
**Social:** @eastproperties1 (TikTok – 24.4K followers, 281.7K likes)

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Images:** Next.js Image component (optimised)
- **Deployment:** Vercel

---

## Design Direction

### Aesthetic
Luxury residential real estate. Think clean, architectural, and editorial — like a high-end property magazine. Dark navy/charcoal tones with warm gold accents. Generous white space. Bold property photography. Confidence without arrogance.

### Color Palette (CSS variables)
```css
--color-primary: #0A1628;       /* Deep navy - primary background */
--color-secondary: #1A2E4A;     /* Lighter navy - cards, sections */
--color-accent: #C9A84C;        /* Warm gold - CTAs, highlights */
--color-accent-light: #E8C97A;  /* Light gold - hover states */
--color-text: #F5F0E8;          /* Warm off-white - body text */
--color-text-muted: #9AA8BE;    /* Muted blue-grey - secondary text */
--color-surface: #111E30;       /* Card surfaces */
--color-border: #243550;        /* Subtle borders */
```

### Typography
- **Display/Headings:** `Cormorant Garamond` (Google Fonts) – elegant, editorial serif
- **Body/UI:** `DM Sans` (Google Fonts) – clean, modern sans-serif
- **Accent/Labels:** `DM Sans` uppercase with letter-spacing

### Tone
Professional, aspirational, locally grounded. Copy should feel like a knowledgeable Nairobi property expert — not corporate jargon.

---

## Site Structure

### Pages

```
/                   → Homepage
/listings           → All listings (filterable)
/listings/[id]      → Individual listing detail
/sell               → Landlord/seller landing page  
/about              → About East Properties
/contact            → Contact page
```

### Homepage Sections (in order)
1. **Hero** – Full-viewport hero with headline, search bar (location + type + price), and CTA
2. **Featured Listings** – 6 highlighted properties (grid/cards)
3. **Property Categories** – Furnished, Unfurnished, Commercial, Houses & Plots
4. **Stats Bar** – e.g. "24.4K+ Followers", "281K+ Likes", "10+ Nairobi Locations Covered"
5. **How It Works** – 3-step process (Browse → Enquire → Move In)
6. **Testimonials** – 2-3 short client testimonials
7. **CTA Banner** – "Have a property to list? Call us today"
8. **Footer** – Logo, nav links, contact, socials

---

## Core Components

### `PropertyCard`
```
- Property image (with lazy loading)
- Badge: "FOR SALE" | "TO LET" | "COMMERCIAL"
- Title / location
- Price (KES or USD)
- Key specs: beds, baths, parking
- Amenity icons: Pool, Gym, Generator, Borehole, Lift
- CTA button: "View Details" or "Enquire Now"
```

### `SearchBar`
```
- Location dropdown (Lavington, Kilimani, Kileleshwa, Karen, Westlands, etc.)
- Type dropdown (Apartment, Townhouse, Commercial, Plot)
- Listing type (To Let / For Sale)
- Price range
- Submit → navigates to /listings with query params
```

### `ListingFilters` (sidebar on /listings)
```
- Property type
- Listing type (To Let / For Sale)
- Price range slider (KES)
- Bedrooms (1, 2, 3, 4, 5+)
- Amenities checkboxes (Pool, Gym, Borehole, Generator, Lift, DSQ)
- Neighbourhood multi-select
```

---

## Listings Data

Seed the project with this real listings data from East Properties. Store in `/data/listings.ts`.

### Sample Listings (use as seed data)

```typescript
export const listings = [
  {
    id: "1",
    title: "2 Bedroom Apartment",
    location: "Lavington",
    type: "apartment",
    status: "to-let",
    price: 75000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 2,
    masterEnsuite: true,
    amenities: ["pool", "gym", "generator", "lift", "borehole", "cctv"],
    description: "Well-designed 2-bedroom apartment in Lavington. Open plan kitchen, heated swimming pool, backup generator.",
    featured: true,
  },
  {
    id: "2",
    title: "3 Bedroom Apartment",
    location: "Lavington",
    type: "apartment",
    status: "to-let",
    price: 65000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 2,
    masterEnsuite: true,
    amenities: ["parking"],
    description: "3 bedrooms at 65k monthly. Master ensuite, laundry area, few units in compound, parking available.",
    featured: true,
  },
  {
    id: "3",
    title: "3 Bedroom + SQ",
    location: "Lavington",
    type: "apartment",
    status: "to-let",
    price: 85000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 3,
    masterEnsuite: true,
    amenities: ["pool", "gym", "lift"],
    description: "3 bed + SQ in serene Lavington. Swimming pool, gym, lift.",
    featured: false,
  },
  {
    id: "4",
    title: "3 Bedroom + SQ",
    location: "Lavington",
    type: "apartment",
    status: "to-let",
    price: 95000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 3,
    masterEnsuite: true,
    amenities: ["lift", "generator"],
    description: "Closed kitchen, all bedrooms ensuite, massive living space, lift, backup generator.",
    featured: false,
  },
  {
    id: "5",
    title: "5 Bedroom Modern Townhouse + DSQ",
    location: "Lavington",
    type: "townhouse",
    status: "to-let",
    price: 420000,
    currency: "KES",
    bedrooms: 5,
    bathrooms: 4,
    masterEnsuite: true,
    amenities: ["generator", "borehole", "cctv", "parking"],
    description: "Beautifully designed 5-bedroom townhouse with DSQ in gated community of 4 homes. 4 en-suite bedrooms with balconies, 2 master bedrooms, walk-in closets, study room.",
    featured: true,
  },
  {
    id: "6",
    title: "2 Bedroom Apartment",
    location: "Kilimani",
    type: "apartment",
    status: "to-let",
    price: 70000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 2,
    masterEnsuite: true,
    amenities: ["generator", "pool", "gym"],
    description: "Huge homely 2 bedrooms in Kilimani. Full backup generator, swimming pool, gym, few units.",
    featured: true,
  },
  {
    id: "7",
    title: "1 Bedroom Apartment",
    location: "Kilimani",
    type: "apartment",
    status: "to-let",
    price: 60000,
    currency: "KES",
    bedrooms: 1,
    bathrooms: 1,
    masterEnsuite: false,
    amenities: ["generator", "pool"],
    description: "Huge homely 1-bedroom in Kilimani. Full backup generator, swimming pool, garden, restaurant.",
    featured: false,
  },
  {
    id: "8",
    title: "2 Bedroom Apartment",
    location: "Kileleshwa",
    type: "apartment",
    status: "to-let",
    price: 65000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 2,
    masterEnsuite: true,
    amenities: ["gym", "pool", "generator", "lift"],
    description: "Huge homely 1-bedroom in Kileleshwa (2 bed variant available). Few units, gym, swimming pool, full backup generator, lift.",
    featured: false,
  },
  {
    id: "9",
    title: "2 Bedroom Apartment for Sale & Rent",
    location: "Kileleshwa",
    type: "apartment",
    status: "both",
    price: 18000000,
    rentalPrice: 120000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 2,
    masterEnsuite: true,
    amenities: ["pool", "gym", "lift", "borehole"],
    description: "Open-plan fitted kitchen, spacious living area, laundry area. Lift, pool, gym, kids' play area, 80 units, borehole + city water, prepaid electricity.",
    featured: true,
  },
  {
    id: "10",
    title: "4 Bedroom Bungalow",
    location: "Karen",
    type: "house",
    status: "both",
    price: 80000000,
    rentalPrice: 250000,
    currency: "KES",
    bedrooms: 4,
    bathrooms: 4,
    masterEnsuite: true,
    amenities: ["borehole", "parking"],
    description: "All-ensuite bungalow in Karen. Spacious SQ, automated gate, garage, landscaped gardens, reliable borehole water.",
    featured: true,
  },
  {
    id: "11",
    title: "6 Bedroom Home + Guest Wing",
    location: "Runda",
    type: "house",
    status: "to-let",
    price: 4500,
    currency: "USD",
    bedrooms: 6,
    bathrooms: 5,
    masterEnsuite: true,
    amenities: ["parking"],
    description: "Elegant 6-bedroom home (5 ensuite) in serene Runda. Separate 2-bed self-contained guest wing, attic with natural light, formal lounge & dining, Jacuzzi master suite, DSQs, gazebo.",
    featured: true,
  },
  {
    id: "12",
    title: "4 Bedroom Duplex + DSQ",
    location: "Riverside Drive",
    type: "apartment",
    status: "to-let",
    price: 350000,
    currency: "KES",
    bedrooms: 4,
    bathrooms: 4,
    masterEnsuite: true,
    amenities: ["generator", "pool", "borehole", "gym"],
    description: "All bedrooms ensuite, spacious living and dining, family TV room, full backup generator, swimming pool, borehole, gym, kids' play area.",
    featured: false,
  },
  {
    id: "13",
    title: "5 Bedroom Mansionette",
    location: "Nyari",
    type: "house",
    status: "for-sale",
    price: 150000000,
    currency: "KES",
    bedrooms: 5,
    bathrooms: 5,
    masterEnsuite: true,
    amenities: [],
    description: "5-bedroom mansionette in prestigious Nyari estate.",
    featured: false,
  },
  {
    id: "14",
    title: "Westlands 1-3 Bedroom Apartments",
    location: "Westlands",
    type: "apartment",
    status: "to-let",
    price: 80000,
    currency: "KES",
    bedrooms: 1,
    bathrooms: 1,
    masterEnsuite: true,
    amenities: ["generator"],
    description: "1BR from 80k, 2BR from 100k, 3BR from 120k. All bedrooms ensuite, laundry area, full backup generator, 24hr security.",
    featured: false,
  },
  {
    id: "15",
    title: "Office Space",
    location: "Upperhill",
    type: "commercial",
    status: "to-let",
    price: 98000,
    currency: "KES",
    bedrooms: 0,
    bathrooms: 0,
    masterEnsuite: false,
    amenities: [],
    description: "Prime office space in Upperhill. 2 months deposit, 1 month rent.",
    featured: false,
  },
  {
    id: "16",
    title: "Studios & 1 Bedroom Apartments",
    location: "Safari Park",
    type: "apartment",
    status: "for-sale",
    price: 5000000,
    currency: "KES",
    bedrooms: 1,
    bathrooms: 1,
    masterEnsuite: false,
    amenities: ["pool", "gym"],
    description: "Studios and 1-bedroom apartments for sale from 5M. Modern development with great amenities.",
    featured: true,
  },
]
```

---

## Key Features to Build

### Phase 1 – Core (MVP)
- [ ] Homepage with hero, featured listings, categories, stats
- [ ] `/listings` page with search + filter sidebar
- [ ] `/listings/[id]` detail page with image gallery, amenities, enquiry form
- [ ] Contact page with WhatsApp CTA (`https://wa.me/254721137918`)
- [ ] Responsive design (mobile-first)
- [ ] Basic SEO (metadata, OpenGraph)

### Phase 2 – Enhanced
- [ ] `/sell` landlord page
- [ ] About page
- [ ] WhatsApp floating button (all pages)
- [ ] Property image carousel on detail page
- [ ] "Similar Properties" section on detail page
- [ ] Social proof section (TikTok follower count, likes)

### Phase 3 – Advanced (optional)
- [ ] CMS integration (Sanity or Contentful) to manage listings without code
- [ ] Google Maps embed on listing detail pages
- [ ] Email enquiry form with Resend
- [ ] Analytics (Vercel Analytics or PostHog)

---

## Important Business Rules

- **Currency:** Always display KES prices with comma formatting (e.g. `KES 75,000`). USD listings should show `USD 4,500`.
- **WhatsApp CTA:** All enquiry actions should deep-link to WhatsApp: `https://wa.me/254721137918?text=Hi, I'm interested in [property title]`
- **Phone:** 0721137918 (formatted as `+254 721 137 918` on the website)
- **Deposit policy:** Default is 2 months deposit unless otherwise stated
- **Service charges:** Note when rent is "inclusive of service charge"

---

## Neighbourhoods Covered

Lavington, Kilimani, Kileleshwa, Karen, Runda, Riverside Drive, Westlands (Brookside), Upperhill, Ngara, Ngong Road, Kiambu Road, Mountain View, Safari Park, Nyari, Kikuyu

---

## Folder Structure

```
/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── listings/
│   │   ├── page.tsx              # Listings grid
│   │   └── [id]/page.tsx         # Listing detail
│   ├── sell/page.tsx
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── ui/                       # shadcn components
│   ├── PropertyCard.tsx
│   ├── SearchBar.tsx
│   ├── ListingFilters.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── AmenityIcon.tsx
│   └── WhatsAppButton.tsx
├── data/
│   └── listings.ts               # Seed listings data
├── lib/
│   └── utils.ts
├── public/
│   └── images/
└── CLAUDE.md
```

---

## Commands

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

---

## Notes for Claude Code

- Always use TypeScript with proper types — no `any`
- All monetary values stored in number type (smallest unit), formatted on display
- Property images: use placeholder images from `https://placehold.co/800x600/0A1628/C9A84C?text=East+Properties` until real photos are provided
- The WhatsApp number in links must always use country code: `254721137918` (drop the leading 0)
- Listings page should support URL query params for filters so links are shareable
- Mobile responsiveness is critical — many users will come from TikTok on mobile
- Add `loading="lazy"` on all images below the fold