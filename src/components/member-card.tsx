import { Rocket } from "lucide-react";

type Props = {
  name?: string;
  role?: string;
  city?: string;
  memberId?: string;
  tier?: "Community" | "Connect" | "Powerhouse";
  className?: string;
  tilt?: boolean;
};

export function MemberCard({
  name = "Aditi Rao",
  role = "Founder",
  city = "Bengaluru",
  memberId = "TKH-KA-BLR-00127",
  tier = "Connect",
  className = "",
  tilt = false,
}: Props) {
  return (
    <div
      className={`group relative aspect-[1.586/1] w-full max-w-[440px] overflow-hidden rounded-2xl bg-gradient-electric-deep p-6 text-white shadow-glow ${tilt ? "transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02] [transform:perspective(1200px)_rotateX(6deg)_rotateY(-8deg)]" : ""} ${className}`}
    >
      {/* Rocket watermark */}
      <Rocket className="absolute -right-6 -top-6 h-40 w-40 text-white/10" strokeWidth={1.2} />
      {/* Mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
        backgroundSize: "22px 22px",
        maskImage: "radial-gradient(ellipse at 30% 30%, black 40%, transparent 75%)",
      }} />
      {/* Shine */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <div className="label-mono text-white/70">TechKnowHub · Member</div>
            <div className="mt-1 font-display text-[11px] font-medium uppercase tracking-widest text-white/60">
              Digital. Build. Automate. Scale.
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 label-mono text-white ring-1 ring-white/20 backdrop-blur">
            {tier}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate font-display text-2xl font-semibold sm:text-[26px]">{name}</div>
            <div className="text-sm text-white/80">
              {role} · {city}
            </div>
            <div className="mt-3 font-mono text-[13px] tracking-[0.18em] text-white/95">{memberId}</div>
          </div>

          {/* QR placeholder */}
          <div className="grid h-20 w-20 shrink-0 grid-cols-8 gap-[2px] rounded-md bg-white p-1.5 sm:h-24 sm:w-24">
            {Array.from({ length: 64 }).map((_, i) => {
              // deterministic pseudo-random pattern
              const on = ((i * 73 + 17) % 5) < 3 || i < 3 || i > 60;
              const corner = i === 0 || i === 7 || i === 56;
              return (
                <span
                  key={i}
                  className={`aspect-square rounded-[1px] ${on || corner ? "bg-[oklch(0.14_0.03_265)]" : "bg-white"}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
