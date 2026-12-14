import * as React from "react";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border-2 border-navy/20 bg-white px-4 text-base text-navy placeholder:text-navy/45 transition outline-none focus:border-accent focus:ring-4 focus:ring-accent/25";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(field, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-32 py-3", className)} {...props} />;
}
