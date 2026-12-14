import { steps } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 md:py-28" aria-labelledby="how-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">How it works</p>
          <h2 id="how-title" className="mt-2 font-heading text-4xl font-bold uppercase leading-tight md:text-5xl">Three simple steps</h2>
        </Reveal>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-1 rounded bg-navy/10 md:block" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 110} className="relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-accent font-heading text-3xl font-bold text-navy shadow-[0_6px_0_var(--color-accent-deep)]">{i + 1}</span>
              <h3 className="mt-6 font-heading text-2xl font-semibold uppercase">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-navy/75">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
