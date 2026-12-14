import { site, services } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${site.url}/#business`,
  name: site.name,
  description: "Local handyman in Sacramento, CA: drywall repair, painting, TV mounting, furniture assembly and small repairs.",
  url: site.url,
  telephone: "+1-916-588-9177",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1941 Trimble Way",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    addressCountry: "US",
  },
  // Open 24 hours, every day.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: String(site.reviewCount), bestRating: "5", worstRating: "1" },
  areaServed: site.areas.map((name) => ({ "@type": "City", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Handyman services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${s.title} in Sacramento`, url: `${site.url}/services/${s.slug}` } })),
  },
};
