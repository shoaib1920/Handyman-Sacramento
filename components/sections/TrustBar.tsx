import { BadgeCheck, Clock, MapPin, Star } from "lucide-react";
import { site } from "@/lib/site";

// "Free estimates" is a PLACEHOLDER: confirm with owner before launch.
const items = [
  { icon: Star, label: `${site.rating.toFixed(1)}★ Google rating` },
  { icon: Clock, label: "Open 24 hours" },
  { icon: MapPin, label: "Local to Sacramento" },
  { icon: BadgeCheck, label: "Free estimates" },
];

export function TrustBar() {
  return (
    <section aria-label="Why customers trust us" className="border-y-4 border-accent bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 md:grid-cols-4 md:px-6">
        {items.map(({ icon: I, label }) => (
          <li key={label} className="flex items-center justify-center gap-3 text-center md:justify-start">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-accent"><I className="size-5" aria-hidden /></span>
            <span className="font-heading text-base font-semibold uppercase leading-tight tracking-wide text-navy md:text-lg">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
