import { ClipboardList, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 text-navy md:py-20" aria-labelledby="cta-title">
      <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-navy/10" />
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2 id="cta-title" className="font-heading text-4xl font-bold uppercase leading-tight md:text-6xl">Got a to-do list? Let&rsquo;s knock it out.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg font-medium text-navy/85">Call any time, we are open 24 hours.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Button asChild size="lg" variant="navy"><a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call {site.phone}</a></Button>
          <Button asChild size="lg" variant="outline-dark"><a href="#quote"><ClipboardList aria-hidden />Get a Free Quote</a></Button>
        </div>
      </Reveal>
    </section>
  );
}
