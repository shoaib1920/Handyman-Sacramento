import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-navy px-4 pt-24 text-center text-white">
      <div>
        <p className="font-heading text-7xl font-bold text-accent">404</p>
        <h1 className="mt-2 font-heading text-4xl font-bold uppercase">That page is missing</h1>
        <p className="mx-auto mt-3 max-w-md text-white/75">We could not find that page, but we can still help with your to-do list.</p>
        <Button asChild className="mt-8"><Link href="/">Back to home</Link></Button>
      </div>
    </section>
  );
}
