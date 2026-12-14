"use client";
import { useState } from "react";
import { CheckCircle2, ImagePlus, Phone, Send } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/Reveal";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");

  // Demo only: no backend. Data is logged to the console.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const photo = fd.get("photo");
    console.log("Quote request (demo)", {
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      zip: fd.get("zip"),
      job: fd.get("job"),
      photo: photo instanceof File && photo.size ? { name: photo.name, size: photo.size } : null,
    });
    setSent(true);
  }

  return (
    <section id="quote" className="bg-navy py-20 text-white md:py-28" aria-labelledby="quote-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent">Free quote</p>
          <h2 id="quote-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">Tell us what needs doing</h2>
          <p className="mt-4 text-lg text-white/80">Send your list with a photo if you have one, and we will come back with a clear quote. Prefer to talk? Call any time.</p>
          <a href={`tel:${site.phoneHref}`} className="mt-6 inline-flex items-center gap-3 font-heading text-3xl font-bold tracking-wide text-accent hover:text-white">
            <Phone className="size-7" aria-hidden />{site.phone}
          </a>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={100}>
          <div className="rounded-2xl bg-white p-6 text-navy shadow-2xl md:p-9">
            {sent ? (
              <div role="status" className="grid place-items-center py-10 text-center">
                <CheckCircle2 className="size-16 text-accent" aria-hidden />
                <h3 className="mt-4 font-heading text-3xl font-bold uppercase">Thanks, we got your request</h3>
                <p className="mt-2 max-w-sm text-navy/75">We will be in touch shortly with your quote. Need it faster? Call {site.phone}.</p>
                <Button variant="outline-dark" className="mt-6" onClick={() => { setSent(false); setFileName(""); }}>Send another</Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" autoComplete="name" required placeholder="Your name" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="(916) 555-0100" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                </div>
                <div>
                  <Label htmlFor="zip">ZIP code</Label>
                  <Input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} required placeholder="95814" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="job">Job description</Label>
                  <Textarea id="job" name="job" required placeholder="What needs fixing, installing or painting?" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="photo">Photo (optional)</Label>
                  <label htmlFor="photo" className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-navy/25 px-4 py-3 text-navy/70 transition hover:border-accent hover:text-navy">
                    <ImagePlus className="size-5 shrink-0 text-accent" aria-hidden />
                    <span className="truncate">{fileName || "Add a photo of the job"}</span>
                  </label>
                  <input id="photo" name="photo" type="file" accept="image/*" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" className="w-full"><Send aria-hidden />Get My Free Quote</Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
