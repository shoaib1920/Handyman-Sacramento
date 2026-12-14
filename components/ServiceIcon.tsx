import { Droplets, DoorOpen, Fence, Fan, Hammer, PaintRoller, Sofa, Tv } from "lucide-react";
import type { Service } from "@/lib/site";

const map = { drywall: Hammer, paint: PaintRoller, tv: Tv, furniture: Sofa, door: DoorOpen, fixture: Fan, fence: Fence, plumbing: Droplets } as const;

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const I = map[name];
  return <I className={className} aria-hidden />;
}
