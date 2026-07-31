import slugify from "slugify";

export function makeSlug(text: string) {
  return slugify(text, { lower: true, strict: true });
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    slug: "wedding",
    title: "Wedding Photography",
    description: "Cinematic full-day coverage with artistic portraits and documentary storytelling.",
    priceFrom: 2500,
  },
  {
    slug: "fashion",
    title: "Fashion",
    description: "Editorial and lookbook campaigns with refined lighting and direction.",
    priceFrom: 1800,
  },
  {
    slug: "commercial",
    title: "Commercial",
    description: "Brand and lifestyle imagery crafted for conversion and prestige.",
    priceFrom: 2000,
  },
  {
    slug: "product",
    title: "Product",
    description: "Precision product photography with sculptural light and clean compositions.",
    priceFrom: 900,
  },
  {
    slug: "events",
    title: "Events",
    description: "Corporate and private events captured with discretion and clarity.",
    priceFrom: 1200,
  },
  {
    slug: "drone",
    title: "Drone",
    description: "Licensed aerial perspectives for estates, venues, and landscapes.",
    priceFrom: 700,
  },
  {
    slug: "videography",
    title: "Videography",
    description: "Short films and highlight reels with cinematic color and sound design.",
    priceFrom: 3000,
  },
] as const;

export const PRICING_TIERS = [
  {
    name: "Essential",
    price: 1200,
    description: "Ideal for intimate sessions and smaller events.",
    features: ["2–3 hour coverage", "1 photographer", "Online gallery", "50 edited images", "Personal use license"],
  },
  {
    name: "Signature",
    price: 2800,
    description: "Our most booked cinematic package.",
    features: [
      "Full-day coverage",
      "2 photographers",
      "Online gallery + highlight film",
      "250+ edited images",
      "Print release",
      "Pre-shoot consultation",
    ],
    featured: true,
  },
  {
    name: "Atelier",
    price: 5500,
    description: "Luxury destination experience with white-glove delivery.",
    features: [
      "Multi-day coverage",
      "Lead + second shooter",
      "Drone add-on included",
      "Custom album design",
      "Rush delivery option",
      "Travel included (regional)",
    ],
  },
] as const;
