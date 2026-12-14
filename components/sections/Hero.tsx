import Image from "next/image";
import { ClipboardList, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/Stars";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-28 text-white md:pt-36" aria-labelledby="hero-title">
      {/* Stock photo (Unsplash). Swap for the owner's real job photo. No faces in the hero. */}
      <Image src="/photos/tools-table.jpg" alt="Cordless drill, hammer and hand tools on a wooden workbench" fill priority sizes="100vw" className="-z-20 object-cover object-center opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-navy to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pb-20 md:px-6 md:pb-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2" aria-label={`Google rating ${site.rating.toFixed(1)} out of 5 from ${site.reviewCount} reviews`}>
            <Stars className="size-4" />
            <span className="text-sm font-semibold"><strong className="font-heading text-lg">{site.rating.toFixed(1)}</strong> on Google &middot; {site.reviewCount} reviews</span>
          </div>

          <h1 id="hero-title" className="mt-6 font-heading text-[2.6rem] font-bold uppercase leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Sacramento&rsquo;s <span className="whitespace-nowrap text-accent">5-Star</span> Handyman <span className="block text-3xl font-semibold text-white/85 sm:text-4xl md:text-5xl">139 Reviews and Counting</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Repairs, installs and odd jobs done right the first time. Available 24/7.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg"><a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call Now</a></Button>
            <Button asChild size="lg" variant="outline"><a href="#quote"><ClipboardList aria-hidden />Get a Free Quote</a></Button>
          </div>
          <p className="mt-5 text-sm text-white/70">{site.phone} &middot; Serving Sacramento, Elk Grove, Roseville, Folsom and nearby</p>
        </div>
      </div>
    </section>
  );
}
