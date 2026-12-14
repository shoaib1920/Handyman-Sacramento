import { faqs } from "@/lib/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

// Answers marked [CONFIRM WITH OWNER] depend on business policy.
const strip = (s: string) => s.replace(/\s*\[CONFIRM WITH OWNER[^\]]*\]/g, "");

function Answer({ text }: { text: string }) {
  const m = text.match(/\[CONFIRM WITH OWNER[^\]]*\]/);
  return (
    <>
      {strip(text)}
      {m && <span className="ml-2 inline-block rounded bg-accent/20 px-2 py-0.5 align-middle text-xs font-semibold uppercase tracking-wide text-accent-deep">{m[0].slice(1, -1)}</span>}
    </>
  );
}

export function FAQ() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })),
  };
  return (
    <section id="faq" className="bg-white py-20 md:py-28" aria-labelledby="faq-title">
      <JsonLd data={schema} />
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal className="text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">FAQ</p>
          <h2 id="faq-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">Good questions</h2>
        </Reveal>
        <Reveal delay={80}>
          <Accordion type="single" collapsible className="mt-10 grid gap-3" defaultValue="item-0">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent><Answer text={f.a} /></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
