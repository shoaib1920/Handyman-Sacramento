import Link from "next/link";
import { Clock, MapPin, Phone, Wrench } from "lucide-react";
import { services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy pb-28 pt-14 text-white/80 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-4 md:px-6">
        <div className="md:col-span-1">
          <p className="flex items-center gap-2.5 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            <span className="grid size-9 place-items-center rounded-lg bg-accent text-navy"><Wrench className="size-5" aria-hidden /></span>
            {site.name}
          </p>
          <p className="mt-4 text-sm leading-relaxed">Local handyman for Sacramento and the surrounding area. 5.0 stars from {site.reviewCount} Google reviews.</p>
        </div>

        <div>
          <h2 className="font-heading text-lg uppercase tracking-wider text-accent">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /><a href={`tel:${site.phoneHref}`} className="font-semibold text-white hover:text-accent">{site.phone}</a></li>
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /><address className="not-italic">{site.address}</address></li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />{site.hours}</li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg uppercase tracking-wider text-accent">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-accent">{s.title}</Link></li>))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg uppercase tracking-wider text-accent">Service areas</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.areas.map((a) => (<li key={a}>{a}, CA</li>))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/60 md:px-6">&copy; 2026 {site.name}</p>
    </footer>
  );
}
