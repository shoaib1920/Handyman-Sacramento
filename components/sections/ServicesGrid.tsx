import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";

// Confirm services with owner.
export function ServicesGrid() {
  return (
    <section id="services" className="bg-paper py-20 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">What we do</p>
          <h2 id="services-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">Handyman services in Sacramento</h2>
          <p className="mt-4 text-lg text-navy/75">From a small patch to a full to-do list. Tap a service to see what is included.</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 4) * 70}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-2xl border-2 border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-navy/10 focus-visible:outline-4 focus-visible:outline-accent/50">
                <span className="grid size-14 place-items-center rounded-xl bg-navy text-accent transition group-hover:bg-accent group-hover:text-navy"><ServiceIcon name={s.icon} className="size-7" /></span>
                <h3 className="mt-5 font-heading text-xl font-semibold uppercase leading-tight">{s.title}</h3>
                <p className="mt-2 flex-1 text-navy/75">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold uppercase tracking-wider text-accent-deep">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
