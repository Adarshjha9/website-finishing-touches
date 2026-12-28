export const siteConfig = {
  businessName: "K.K interior",
  category: "Interior Designer & Turnkey Execution",
  rating: "5.0",
  reviewCount: 2,
  address:
    "Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009",
  phoneNumber: "",
  whatsappNumber: "",
  emailAddress: "",
  instagramUrl: "",
  businessHours: "Contact for timings",
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009")}`,
  googleReviewUrl: "",
  heroVideoUrl: "",
  heroScenes: [
    {
      title: "Living room",
      alt: "Warm contemporary living room with layered natural materials",
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Modular kitchen",
      alt: "Refined modern kitchen with clean cabinetry and warm finishes",
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Ceiling and lounge",
      alt: "Sculptural ceiling details over an elegant lounge space",
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=88",
    },
    {
      title: "Master bedroom",
      alt: "Quiet master bedroom in soft natural tones",
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=88",
    },
  ],
} as const;

export const serviceGroups = [
  "All (12)",
  "Rooms & Spaces",
  "Finishes & Details",
  "Decor & Selection",
] as const;

export const services = [
  {
    name: "Appliance selection",
    group: "Decor & Selection",
    description: "Choose appliances that fit your daily routine and kitchen plan.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    alt: "Thoughtfully planned modern kitchen with built-in appliances",
    icon: "appliance",
  },
  {
    name: "Bathroom design",
    group: "Rooms & Spaces",
    description: "Calm, practical bathrooms with carefully considered finishes.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=82",
    alt: "Elegant bathroom with stone finishes and warm lighting",
    icon: "bath",
  },
  {
    name: "Bedroom design",
    group: "Rooms & Spaces",
    description: "Restful bedrooms planned around comfort, storage, and light.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=82",
    alt: "Serene contemporary bedroom with soft layered textiles",
    icon: "bedroom",
  },
  {
    name: "Cabinetry and hardware design",
    group: "Finishes & Details",
    description: "Custom storage with well-matched profiles, fittings, and hardware.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
    alt: "Custom cabinetry with considered joinery and finish details",
    icon: "cabinetry",
  },
  {
    name: "Dining room design",
    group: "Rooms & Spaces",
    description: "Welcoming dining spaces made for everyday meals and gatherings.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=82",
    alt: "Warmly lit dining space with a natural wood table",
    icon: "dining",
  },
  {
    name: "Door design",
    group: "Finishes & Details",
    description: "Distinctive doors and finishes that bring rooms together.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
    alt: "Beautifully detailed interior doorway and wall finish",
    icon: "door",
  },
  {
    name: "Home decor selection",
    group: "Decor & Selection",
    description: "Finishing touches selected to feel personal, balanced, and lasting.",
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1000&q=82",
    alt: "Thoughtful home decor accents in a softly styled living room",
    icon: "decor",
  },
  {
    name: "Interior decorating",
    group: "Decor & Selection",
    description: "A considered mix of texture, furniture, art, and accessories.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82",
    alt: "Layered contemporary interior styling with natural textures",
    icon: "decorating",
  },
  {
    name: "Interior painting",
    group: "Finishes & Details",
    description: "Smooth, well-prepared paint finishes in a thoughtful palette.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
    alt: "Softly toned interior walls with clean finishing details",
    icon: "painting",
  },
  {
    name: "Kitchen design",
    group: "Rooms & Spaces",
    description: "Hard-working kitchens with an easy flow and warm character.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    alt: "Modern kitchen with clean lines and warm natural finishes",
    icon: "kitchen",
  },
  {
    name: "Lighting design",
    group: "Finishes & Details",
    description: "Layered lighting that brings depth, warmth, and everyday ease.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=82",
    alt: "Warm ambient lighting across a carefully designed interior",
    icon: "lighting",
  },
  {
    name: "Living room design",
    group: "Rooms & Spaces",
    description: "A generous, comfortable living room shaped around how you live.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
    alt: "Elegant living room with understated furnishings and natural light",
    icon: "living",
  },
] as const;

export const inquiryServiceOptions = [
  ...services.map((service) => service.name),
  "Full Home Turnkey",
  "Wooden False Ceiling",
] as const;

export const propertyTypeOptions = ["1BHK", "2BHK", "3BHK", "Villa", "Office", "Single Room"] as const;

export const portfolioCategories = [
  "All",
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Ceiling & Lighting",
  "Bathroom & Doors",
] as const;

export const portfolioItems = [
  {
    title: "Quietly layered living",
    category: "Living Room",
    alt: "Soft neutral living room with a curved sofa and textured finishes",
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "A kitchen made for gathering",
    category: "Kitchen",
    alt: "Modern kitchen with warm wood cabinetry and a sculptural island",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "A softer place to land",
    category: "Bedroom",
    alt: "Calm master bedroom with tactile linens and soft natural colors",
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "Light, layered overhead",
    category: "Ceiling & Lighting",
    alt: "Warmly illuminated lounge with considered ceiling details",
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "A restorative bathroom",
    category: "Bathroom & Doors",
    alt: "Refined bathroom with quiet stone surfaces and warm fixtures",
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "Natural tones, considered detail",
    category: "Living Room",
    alt: "Sunlit living space finished in warm wood and linen tones",
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
  {
    title: "Gather around the table",
    category: "Kitchen",
    alt: "Open dining and kitchen space with warm natural materials",
    src: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85",
    shape: "portfolio-tall",
  },
  {
    title: "A detail that completes the room",
    category: "Ceiling & Lighting",
    alt: "Sculptural pendant lighting above a softly finished interior",
    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
    shape: "",
  },
] as const;

export const reviewCards = [
  {
    excerpts: ["Excellent interior design service."],
  },
  {
    excerpts: [
      "Professional work, good quality materials and attention to every small detail.",
      "Very professional team, premium finishing and beautiful designs.",
    ],
  },
] as const;

export function getPhoneHref(): string | null {
  const phone = siteConfig.phoneNumber.trim().replace(/[^\d+]/g, "");
  return phone ? `tel:${phone}` : null;
}

export function getWhatsAppHref(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getEmailHref(subject: string, body: string): string | null {
  const address = siteConfig.emailAddress.trim();
  if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return null;
  return `mailto:${encodeURIComponent(address)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getInstagramHref(): string | null {
  try {
    const url = new URL(siteConfig.instagramUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function getGoogleReviewHref(): string | null {
  try {
    const url = new URL(siteConfig.googleReviewUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}