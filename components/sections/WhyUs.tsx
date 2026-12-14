import Image from "next/image";
import { Check } from "lucide-react";
import { whyUs } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function WhyUs() {
  return (
    <section id="why-us" className="bg-navy py-20 text-white md:py-28" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
        <Reveal>
          {/* Stock photo (Unsplash). Swap for the owner's real job photo. */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white/10">
            <Image src="/photos/toolbelt.jpg" alt="Handyman's tool belt with pliers, tape measure and hand tools" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            <div className="absolute bottom-0 left-0 rounded-tr-2xl bg-accent px-5 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-navy">Done right the first time</div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent">Why homeowners pick us</p>
            <h2 id="why-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">A handyman you can count on</h2>
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {whyUs.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 80} className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="grid size-9 place-items-center rounded-full bg-accent text-navy"><Check className="size-5" strokeWidth={3} aria-hidden /></span>
                <h3 className="mt-4 font-heading text-xl font-semibold uppercase">{w.title}</h3>
                <p className="mt-1.5 text-white/75">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
