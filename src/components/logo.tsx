import { Rocket } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-electric shadow-glow-soft">
        <Rocket className="h-4.5 w-4.5 text-white" strokeWidth={2.4} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/25" />
      </span>
      {!compact && (
        <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">
          TechKnowHub
        </span>
      )}
    </div>
  );
}
