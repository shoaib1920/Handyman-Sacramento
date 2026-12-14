"use client";
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("rounded-xl border-2 border-navy/10 bg-white transition data-[state=open]:border-accent", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn("group flex min-h-14 flex-1 items-center justify-between gap-4 px-5 py-4 text-left font-heading text-lg font-semibold uppercase tracking-wide text-navy outline-none focus-visible:ring-4 focus-visible:ring-accent/40 rounded-xl", className)}
        {...props}
      >
        {children}
        <ChevronDown className="size-5 shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-180" aria-hidden />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content className="acc-content overflow-hidden text-navy/80" {...props}>
      <div className={cn("px-5 pb-5 text-base leading-relaxed", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
