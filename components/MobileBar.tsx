import { Phone, ClipboardList } from "lucide-react";
import { site } from "@/lib/site";

// Sticky bottom bar on phones: always one tap from a call or a quote.
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-navy p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={`tel:${site.phoneHref}`} className="flex h-14 items-center justify-center gap-2 rounded-lg bg-accent font-heading text-lg font-semibold uppercase tracking-wide text-navy active:translate-y-px">
        <Phone className="size-5" aria-hidden />Call Now
      </a>
      <a href="/#quote" className="flex h-14 items-center justify-center gap-2 rounded-lg border-2 border-white/70 font-heading text-lg font-semibold uppercase tracking-wide text-white active:bg-white/10">
        <ClipboardList className="size-5" aria-hidden />Free Quote
      </a>
    </div>
  );
}
