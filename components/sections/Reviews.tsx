"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviewSlots, site } from "@/lib/site";
import { Stars } from "@/components/Stars";
import { Reveal } from "@/components/Reveal";

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.getBoundingClientRect().width ?? 320) + 20;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-paper py-20 md:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">Reviews</p>
            <h2 id="reviews-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">5.0 stars from {site.reviewCount} Google reviews</h2>
            <p className="mt-3 flex items-center gap-3 text-navy/75"><Stars /> <span>Rated 5.0 on Google</span></p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button type="button" onClick={() => go(-1)} aria-label="Previous reviews" className="grid size-12 place-items-center rounded-full border-2 border-navy text-navy transition hover:bg-navy hover:text-white"><ChevronLeft aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next reviews" className="grid size-12 place-items-center rounded-full border-2 border-navy text-navy transition hover:bg-navy hover:text-white"><ChevronRight aria-hidden /></button>
          </div>
        </Reveal>

        {/* PLACEHOLDERS: paste real Google reviews into reviewSlots in lib/site.ts. Never invent reviews or names. */}
        <ul ref={track} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4" aria-label="Customer reviews" tabIndex={0}>
          {reviewSlots.map((r) => (
            <li key={r.id} className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
              <figure className="flex h-full flex-col rounded-2xl border-2 border-navy/10 bg-white p-7">
                <Quote className="size-8 text-accent" aria-hidden />
                <div className="mt-3"><Stars className="size-4" /></div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-navy/80">{r.text}</blockquote>
                <figcaption className="mt-6 border-t border-navy/10 pt-4 text-sm font-semibold text-navy">{r.author}<span className="block font-normal text-navy/60">Google review</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
