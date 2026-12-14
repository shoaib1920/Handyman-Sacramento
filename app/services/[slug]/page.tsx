import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ClipboardList, Phone } from "lucide-react";
import { services, site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Stars } from "@/components/Stars";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const t = `${s.title} Sacramento | ${site.phone}`;
  const d = `${s.title} in Sacramento by Handyman Sacramento, a 5.0-star local handyman with ${site.reviewCount} Google reviews, open 24 hours. Free quotes: ${site.phone}.`;
  return { title: t, description: d, alternates: { canonical: `/services/${s.slug}` }, openGraph: { title: t, description: d, url: `/services/${s.slug}`, images: [s.image] } };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${s.title} in Sacramento`,
    serviceType: s.title,
    description: s.intro,
    url: `${site.url}/services/${s.slug}`,
    provider: { "@type": "LocalBusiness", name: site.name, telephone: "+1-916-588-9177", url: site.url },
    areaServed: site.areas.map((name) => ({ "@type": "City", name })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="relative isolate overflow-hidden bg-navy pt-28 text-white md:pt-36">
        {/* Stock photo (Unsplash). Swap for the owner's real job photo. */}
        <Image src={s.image} alt={s.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        <div className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="hover:text-accent">Home</Link> <span aria-hidden>/</span> <Link href="/#services" className="hover:text-accent">Services</Link> <span aria-hidden>/</span> <span className="text-white">{s.title}</span>
          </nav>
          <span className="mt-6 grid size-14 place-items-center rounded-xl bg-accent text-navy"><ServiceIcon name={s.icon} className="size-7" /></span>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold uppercase leading-[1.05] md:text-6xl">{s.title} in <span className="text-accent">Sacramento</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">{s.intro}</p>
          <p className="mt-5 flex items-center gap-3 text-sm text-white/80"><Stars className="size-4" /> 5.0 on Google &middot; {site.reviewCount} reviews &middot; Open 24 hours</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg"><a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call {site.phone}</a></Button>
            <Button asChild size="lg" variant="outline"><Link href="/#quote"><ClipboardList aria-hidden />Get a Free Quote</Link></Button>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold uppercase md:text-4xl">What is included</h2>
            <ul className="mt-6 grid gap-3">
              {s.includes.map((i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl bg-white px-4 py-4 font-semibold ring-1 ring-navy/10">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-navy"><Check className="size-4" strokeWidth={3} aria-hidden /></span>{i}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy/75">Serving {site.areas.join(", ")} and nearby. Not sure it is covered? Call {site.phone} and ask.</p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold uppercase md:text-4xl">Common questions</h2>
            <dl className="mt-6 grid gap-4">
              {s.faq.map((f) => (
                <div key={f.q} className="rounded-xl border-2 border-navy/10 bg-white p-5">
                  <dt className="font-heading text-lg font-semibold uppercase">{f.q}</dt>
                  <dd className="mt-2 text-navy/80">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20" aria-labelledby="more-title">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 id="more-title" className="font-heading text-3xl font-bold uppercase">More handyman services in Sacramento</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex h-full flex-col rounded-2xl border-2 border-navy/10 p-5 transition hover:-translate-y-1 hover:border-accent">
                  <ServiceIcon name={o.icon} className="size-8 text-accent" />
                  <h3 className="mt-3 font-heading text-lg font-semibold uppercase">{o.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-deep">View <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-accent py-14 text-center text-navy">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-heading text-4xl font-bold uppercase md:text-5xl">Got a to-do list? Let&rsquo;s knock it out.</h2>
          <Button asChild size="lg" variant="navy" className="mt-6"><a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call {site.phone}</a></Button>
        </div>
      </section>
    </>
  );
}
