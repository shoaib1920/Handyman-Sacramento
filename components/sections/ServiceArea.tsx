import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function ServiceArea() {
  return (
    <section id="service-area" className="bg-paper py-20 md:py-28" aria-labelledby="area-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">Service area</p>
          <h2 id="area-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">Serving Sacramento and nearby</h2>
          <p className="mt-4 text-lg text-navy/75">Based at {site.address}. We cover Sacramento and the surrounding areas.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {site.areas.map((a) => (
              <li key={a} className="flex items-center gap-2 rounded-lg bg-white px-3 py-3 font-semibold ring-1 ring-navy/10"><MapPin className="size-4 shrink-0 text-accent" aria-hidden />{a}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-3" delay={100}>
          <div className="overflow-hidden rounded-2xl border-4 border-navy/10 bg-white">
            <iframe
              title="Map of Sacramento, California service area"
              src="https://www.google.com/maps?q=Sacramento,+CA&z=10&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full md:h-[460px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
