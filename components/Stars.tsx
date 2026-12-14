import { Star } from "lucide-react";

export function Stars({ className = "size-5" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} aria-hidden />
      ))}
    </span>
  );
}
