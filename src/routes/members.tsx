import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquare, Search, UserPlus, Users2 } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { memberCities, memberOpenTo, memberTiers, members } from "@/data/members";

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Members Directory — TechKnowHub" },
      { name: "description", content: "Browse founders, operators, investors, engineers and designers across the TechKnowHub ecosystem." },
      { property: "og:title", content: "Members Directory — TechKnowHub" },
      { property: "og:description", content: "The city-by-city network behind India's next generation of startups." },
    ],
  }),
  component: MembersPage,
});

function MembersPage() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("All cities");
  const [tier, setTier] = useState("All tiers");
  const [open, setOpen] = useState("All");
  const [onlineOnly, setOnlineOnly] = useState(false);

  const list = useMemo(() => members.filter((m) => {
    if (city !== "All cities" && m.city !== city) return false;
    if (tier !== "All tiers" && m.tier !== tier) return false;
    if (open !== "All" && !m.openTo.includes(open)) return false;
    if (onlineOnly && !m.online) return false;
    if (q && !`${m.name} ${m.role} ${m.skills.join(" ")} ${m.city}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [q, city, tier, open, onlineOnly]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-surface">
          <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <span className="label-mono text-primary">Members directory</span>
              <h1 className="mt-3 font-display text-[clamp(1.9rem,3.5vw+1rem,3rem)] font-semibold leading-tight text-foreground">
                The network behind{" "}
                <span className="text-gradient-electric">every idea.</span>
              </h1>
              <p className="mt-3 text-[15px] text-muted-foreground">
                {members.length}+ founders, operators, investors and builders — verified by Member ID.
              </p>
            </div>
          </div>
        </section>

        <section className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search members, skills..." className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <Chip label="City" value={city} onChange={setCity} options={[...memberCities]} />
              <Chip label="Tier" value={tier} onChange={setTier} options={[...memberTiers]} />
              <Chip label="Open to" value={open} onChange={setOpen} options={[...memberOpenTo]} />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm">
                <input type="checkbox" checked={onlineOnly} onChange={(e) => setOnlineOnly(e.target.checked)} className="accent-primary" />
                <span className="text-xs font-medium text-muted-foreground">Online now</span>
              </label>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{list.length}</span> members</div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map((m) => (
              <div key={m.memberId} className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-electric text-base font-semibold text-white">
                      {m.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                    </span>
                    {m.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-growth" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-display text-base font-semibold text-foreground">{m.name}</h3>
                      <TierBadge tier={m.tier} />
                    </div>
                    <div className="truncate text-sm text-muted-foreground">{m.role}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] tracking-widest text-muted-foreground">{m.memberId}</div>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{m.bio}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.skills.map((s) => (
                    <span key={s} className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">{s}</span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.openTo.map((o) => (
                    <span key={o} className="rounded-full bg-growth/10 px-2 py-0.5 text-[11px] font-medium text-growth">{o}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>{m.city}</span>
                  <div className="flex gap-1.5">
                    <button className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 font-semibold hover:bg-accent">
                      <MessageSquare className="h-3.5 w-3.5" /> Message
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-full bg-gradient-electric px-3 py-1.5 font-semibold text-white shadow-glow-soft">
                      <UserPlus className="h-3.5 w-3.5" /> Connect
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {list.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-16 text-center text-muted-foreground">No members match your filters.</div>
          )}
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
            <Users2 className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-3 font-display text-2xl font-semibold text-foreground">Not in the directory yet?</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">Get your Member ID and appear here — verified, filterable and reachable.</p>
            <Link to="/signup" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft">Join now</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function TierBadge({ tier }: { tier: string }) {
  const cls = tier === "Powerhouse" ? "bg-gradient-electric text-white" : tier === "Connect" ? "bg-primary/15 text-primary" : "bg-accent text-accent-foreground";
  return <span className={`shrink-0 rounded-full px-2 py-0.5 label-mono ${cls}`}>{tier}</span>;
}

function Chip({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="cursor-pointer bg-transparent pr-4 text-sm font-medium text-foreground outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
