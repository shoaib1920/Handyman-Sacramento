"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, Wrench, X } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#service-area", label: "Areas" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open ? "bg-navy shadow-lg shadow-navy/20" : "bg-navy/90"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-[72px] md:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-lg bg-accent text-navy"><Wrench className="size-5" aria-hidden /></span>
          <span className="font-heading text-xl font-bold uppercase leading-none tracking-wide md:text-2xl">
            Handyman <span className="text-accent">Sacramento</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="font-heading text-base uppercase tracking-wider text-white/85 transition hover:text-accent">{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex md:h-11 md:px-5">
            <a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call {site.phone}</a>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg border-2 border-white/30 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-navy px-4 pb-28 pt-4 lg:hidden">
        <nav aria-label="Mobile" className="grid gap-1">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-4 font-heading text-2xl uppercase tracking-wide text-white active:bg-white/10">{n.label}</Link>
          ))}
        </nav>
        <Button asChild size="lg" className="mt-6 w-full">
          <a href={`tel:${site.phoneHref}`}><Phone aria-hidden />Call {site.phone}</a>
        </Button>
      </div>
    </header>
  );
}
