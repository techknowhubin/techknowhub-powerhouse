import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Clock, MapPin, Search, Users2, Wifi, X } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Modal } from "@/components/ui/modal";
import { presenceMembers, venueCities, venueTypes, venues, type Venue } from "@/data/venues";
import { fetchUserVenueCheckins, fetchVenues, toggleVenueCheckin } from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/venues")({
  beforeLoad: () => {
    if (!FEATURES.venues) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.venues ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Partner Venues — TechKnowHub" },
      { name: "description", content: "Coworking spaces and cafés where TechKnowHub members meet, check in, and connect — city by city." },
      { property: "og:title", content: "Partner Venues — TechKnowHub" },
      { property: "og:description", content: "24 partner venues across 4 cities. Check in, see who's around, request meetups." },
    ],
  }),
  component: VenuesPage,
});

function VenuesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: venueList = venues } = useQuery({
    queryKey: ["venues"],
    queryFn: fetchVenues,
    initialData: venues,
  });
  const { data: myCheckins = [] } = useQuery({
    queryKey: ["venue_checkins", user?.id],
    queryFn: () => fetchUserVenueCheckins(user!.id),
    enabled: Boolean(user?.id),
  });
  const [q, setQ] = useState("");
  const [city, setCity] = useState("All cities");
  const [type, setType] = useState("All types");
  const [active, setActive] = useState<Venue | null>(null);

  const checkedIn = useMemo(() => {
    const map: Record<string, boolean> = {};
    myCheckins.forEach((slug) => {
      map[slug] = true;
    });
    return map;
  }, [myCheckins]);

  const checkinMutation = useMutation({
    mutationFn: ({ slug, isCheckedIn }: { slug: string; isCheckedIn: boolean }) =>
      toggleVenueCheckin(user!.id, slug, isCheckedIn),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["venue_checkins", user?.id] });
    },
  });

  function handleToggleCheckin(slug: string) {
    if (!user) {
      setActive(null);
      navigate({ to: "/login" });
      return;
    }
    checkinMutation.mutate({ slug, isCheckedIn: !!checkedIn[slug] });
  }

  const list = useMemo(() => venueList.filter((v) => {
    if (city !== "All cities" && v.city !== city) return false;
    if (type !== "All types" && v.type !== type) return false;
    if (q && !`${v.name} ${v.neighborhood} ${v.city}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [venueList, q, city, type]);

  const totalPresent = list.reduce((n, v) => n + v.present + (checkedIn[v.slug] ? 1 : 0), 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* Header */}
        <section className="relative overflow-hidden bg-surface">
          <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="label-mono text-primary">Partner venues</span>
                <h1 className="mt-3 font-display text-[clamp(1.9rem,3.5vw+1rem,3rem)] font-semibold leading-tight text-foreground">
                  Coworking & cafés where{" "}
                  <span className="text-gradient-electric">members meet.</span>
                </h1>
                <p className="mt-3 text-[15px] text-muted-foreground">
                  Show your Member ID for perks. Check in to see who else is around and request meetups where you already are.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card px-5 py-4 shadow-card">
                <div className="label-mono text-muted-foreground">Live now</div>
                <div className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inset-0 rounded-full bg-growth pulse-dot" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-growth" />
                  </span>
                  {totalPresent} members checked in
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search venues, neighbourhoods..." className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <Chip label="City" value={city} onChange={setCity} options={[...venueCities]} />
              <Chip label="Type" value={type} onChange={setType} options={[...venueTypes]} />
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((v) => {
              const isIn = !!checkedIn[v.slug];
              const present = v.present + (isIn ? 1 : 0);
              return (
                <div key={v.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft">
                  <div className={`relative aspect-[16/9] w-full bg-gradient-to-br ${v.image}`}>
                    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)", backgroundSize: "18px 18px" }} />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="rounded-full bg-white/20 px-2.5 py-1 label-mono text-white backdrop-blur">{v.type}</span>
                    </div>
                    <PresenceCluster count={present} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold text-foreground">{v.name}</h3>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {v.neighborhood}, {v.city}
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-foreground/90">
                      {v.perks.slice(0, 2).map((p) => (
                        <li key={p} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}</li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {v.hours}</span>
                      <span className="inline-flex items-center gap-1"><Wifi className="h-3.5 w-3.5" /> {v.wifiMbps} Mbps</span>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                      <div className="flex items-center gap-1.5 text-xs text-growth">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inset-0 rounded-full bg-growth pulse-dot" />
                          <span className="relative h-2 w-2 rounded-full bg-growth" />
                        </span>
                        {present} here now
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setActive(v)} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-accent">Details</button>
                        <button
                          onClick={() => handleToggleCheckin(v.slug)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${isIn ? "border border-growth/30 bg-growth/15 text-growth" : "bg-gradient-electric text-white shadow-glow-soft"}`}
                        >
                          {isIn ? "Checked in" : "Check in"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {list.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-16 text-center text-muted-foreground">No venues match your filters.</div>
          )}
        </section>
      </main>

      {active && <VenueDetail venue={active} onClose={() => setActive(null)} checkedIn={!!checkedIn[active.slug]} onToggle={() => handleToggleCheckin(active.slug)} />}
      <SiteFooter />
    </div>
  );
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

function PresenceCluster({ count }: { count: number }) {
  const shown = Math.min(count, 4);
  return (
    <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur">
      <div className="flex -space-x-1.5">
        {Array.from({ length: shown }).map((_, i) => (
          <span key={i} className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white ring-2 ring-black/40">
            <span className="h-1.5 w-1.5 rounded-full bg-growth pulse-dot" />
          </span>
        ))}
      </div>
      <span className="label-mono text-white">{count}</span>
    </div>
  );
}

function VenueDetail({ venue, onClose, checkedIn, onToggle }: { venue: Venue; onClose: () => void; checkedIn: boolean; onToggle: () => void }) {
  const here = presenceMembers.filter((m) => m.venue === venue.slug);
  return (
    <Modal onClose={onClose} size="xl" className="max-w-3xl" ariaLabel={venue.name}>
      <div className={`relative aspect-[21/9] w-full bg-gradient-to-br ${venue.image}`}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)", backgroundSize: "18px 18px" }} />
          <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 text-white backdrop-blur hover:bg-black/60"><X className="h-4 w-4" /></button>
          <div className="absolute bottom-4 left-6 text-white">
            <div className="label-mono text-white/80">{venue.type} · {venue.city}</div>
            <h2 className="font-display text-2xl font-semibold">{venue.name}</h2>
          </div>
        </div>
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[2fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {venue.address}</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {venue.hours}</span>
              <span className="inline-flex items-center gap-1"><Wifi className="h-4 w-4" /> {venue.wifiMbps} Mbps</span>
            </div>
            <div className="mt-5">
              <div className="label-mono text-muted-foreground">Member perks</div>
              <ul className="mt-2 space-y-2 text-sm">
                {venue.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-foreground/90"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <div className="label-mono text-muted-foreground">Here now</div>
              <span className="inline-flex items-center gap-1 text-xs text-growth">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-growth pulse-dot" />
                  <span className="relative h-2 w-2 rounded-full bg-growth" />
                </span>
                {venue.present + (checkedIn ? 1 : 0)}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {here.slice(0, 4).map((m) => (
                <li key={m.memberId} className="flex items-center gap-3 rounded-lg bg-background p-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-electric text-xs font-semibold text-white">{m.name[0]}</span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">{m.name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{m.role}</div>
                  </div>
                </li>
              ))}
              {checkedIn && (
                <li className="flex items-center gap-3 rounded-lg border border-dashed border-primary/40 bg-primary/5 p-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">You</span>
                  <div><div className="text-sm font-medium text-foreground">You're here</div><div className="text-[11px] text-muted-foreground">Visible to members</div></div>
                </li>
              )}
            </ul>
            <button onClick={onToggle} className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ${checkedIn ? "border border-growth/30 bg-growth/15 text-growth" : "bg-gradient-electric text-white shadow-glow-soft"}`}>
              <Users2 className="h-4 w-4" /> {checkedIn ? "Check out" : "Check in here"}
            </button>
            <Link to="/membership" className="mt-2 block text-center text-xs text-muted-foreground hover:text-foreground">Not a member? See plans →</Link>
          </div>
        </div>
    </Modal>
  );
}
