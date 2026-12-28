import { createFileRoute } from "@tanstack/react-router";

import { KkInteriorSite } from "@/components/kk-interior-site";
import { services, siteConfig } from "@/config/siteConfig";

const pageTitle = "K.K interior — Turnkey Interior Designer in Greater Noida West & Ghaziabad";
const pageDescription =
  "Complete residential and commercial interiors, from material selection to finishing, with K.K interior in Greater Noida West and Ghaziabad.";
const heroImage = siteConfig.heroScenes[0]?.src ?? "";

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.businessName,
  description: pageDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201009",
    addressCountry: "IN",
  },
  areaServed: ["Greater Noida West", "Ghaziabad"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: siteConfig.rating,
    reviewCount: siteConfig.reviewCount,
  },
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.name },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessStructuredData) }}
      />
      <KkInteriorSite />
    </>
  );
}
