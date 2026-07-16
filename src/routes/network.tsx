import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Filter, Flame, MapPin, Plus, Search, Sparkles, Users2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { cities, ideas, ideaStages, ideaTypes, lookingForTags, type Idea } from "@/data/network";

export const Route = createFileRoute("/network")({
  head: () => ({
    meta: [
      { title: "Ideas Hub — TechKnowHub Network" },
      { name: "description", content: "Post startup and business ideas, express interest, request intros, and meet fellow members at partner venues across India." },
      { property: "og:title", content: "Ideas Hub — TechKnowHub Network" },
      { property: "og:description", content: "Where founders, operators and investors meet — one idea at a time." },
    ],
  }),
  component: NetworkPage,
});

function NetworkPage() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState<string>("All cities");
  const [type, setType] = useState<string>("All types");
  const [stage, setStage] = useState<string>("All stages");
  const [sort, setSort] = useState<"trending" | "newest" | "interested">("trending");
  const [openPost, setOpenPost] = useState(false);
  const [active, setActive] = useState<Idea | null>(null);

  const filtered = useMemo(() => {
    let list = ideas.filter((i) => {
      if (city !== "All cities" && i.city !== city) return false;
      if (type !== "All types" && i.type !== type) return false;
      if (stage !== "All stages" && i.stage !== stage) return false;
      if (q && !`${i.title} ${i.summary} ${i.city}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "newest") list = [...list].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    else if (sort === "interested") list = [...list].sort((a, b) => b.interested - a.interested);
    else list = [...list].sort((a, b) => Number(!!b.hot) - Number(!!a.hot) || b.interested - a.interested);
    return list;
  }, [q, city, type, stage, sort]);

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
                <span className="inline-flex items-center gap-2 label-mono text-primary">
                  <Sparkles className="h-3.5 w-3.5" /> Ideas Hub
                </span>
                <h1 className="mt-3 font-display text-[clamp(1.9rem,3.5vw+1rem,3rem)] font-semibold leading-tight text-foreground">
                  Ideas being built{" "}
                  <span className="text-gradient-electric">right now.</span>
                </h1>
                <p className="mt-3 text-[15px] text-muted-foreground">
                  Browse startup, business and proven-concept ideas. Express interest, request intros, meet in your city.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link to="/members" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-semibold hover:bg-accent">
                  <Users2 className="h-4 w-4" /> Members directory
                </Link>
                <button
                  onClick={() => setOpenPost(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02]"
                >
                  <Plus className="h-4 w-4" /> Post an idea
                </button>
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
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search ideas, cities, tags..."
                  className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Select label="City" value={city} onChange={setCity} options={[...cities]} />
              <Select label="Type" value={type} onChange={setType} options={[...ideaTypes]} />
              <Select label="Stage" value={stage} onChange={setStage} options={[...ideaStages]} />
              <div className="ml-auto flex items-center gap-2">
                <span className="hidden text-xs text-muted-foreground sm:inline">Sort</span>
                <div className="inline-flex rounded-full border border-border bg-surface p-1 text-xs font-medium">
                  {(["trending", "newest", "interested"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSort(s)}
                      className={`rounded-full px-3 py-1.5 capitalize transition-colors ${sort === s ? "bg-gradient-electric text-white" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
            <span><span className="font-semibold text-foreground">{filtered.length}</span> ideas found</span>
            {(q || city !== "All cities" || type !== "All types" || stage !== "All stages") && (
              <button
                onClick={() => { setQ(""); setCity("All cities"); setType("All types"); setStage("All stages"); }}
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <Filter className="h-3.5 w-3.5" /> Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-16 text-center">
              <p className="text-muted-foreground">No ideas match your filters.</p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((i) => (
                <button
                  key={i.slug}
                  onClick={() => setActive(i)}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-6 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft"
                >
                  <div className="flex items-center gap-2">
                    <TypePill type={i.type} />
                    <StagePill stage={i.stage} />
                    {i.hot && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-coral/15 px-2.5 py-1 label-mono text-coral">
                        <Flame className="h-3 w-3" /> Hot
                      </span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {i.city}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">{i.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{i.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {i.lookingFor.map((tag) => (
                      <span key={tag} className="rounded-full bg-growth/10 px-2.5 py-1 text-[11px] font-medium text-growth">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs">
                    <div>
                      <div className="text-muted-foreground">{i.postedDaysAgo}d ago · by</div>
                      <div className="mt-0.5 font-medium text-foreground">{i.postedBy.name}</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-growth">
                      <Users2 className="h-4 w-4" /> {i.interested} interested
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      {openPost && <PostIdeaDialog onClose={() => setOpenPost(false)} />}
      {active && <IdeaDetailDialog idea={active} onClose={() => setActive(null)} />}

      <SiteFooter />
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer bg-transparent pr-4 text-sm font-medium text-foreground outline-none"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function TypePill({ type }: { type: string }) {
  const cls = type === "proven-concept" ? "bg-growth/15 text-growth" : type === "startup" ? "bg-primary/15 text-primary" : "bg-accent text-accent-foreground";
  return <span className={`rounded-full px-2.5 py-1 label-mono ${cls}`}>{type.replace("-", " ")}</span>;
}

function StagePill({ stage }: { stage: string }) {
  return <span className="rounded-full border border-border bg-background px-2.5 py-1 label-mono text-muted-foreground">{stage}</span>;
}

function IdeaDetailDialog({ idea, onClose }: { idea: Idea; onClose: () => void }) {
  return (
    <Dialog onClose={onClose}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <TypePill type={idea.type} />
          <StagePill stage={idea.stage} />
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {idea.city}
          </span>
        </div>
        <button onClick={onClose} aria-label="Close" className="rounded-full p-1 text-muted-foreground hover:bg-accent"><X className="h-4 w-4" /></button>
      </div>
      <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">{idea.title}</h2>
      <p className="mt-3 text-[15px] text-muted-foreground">{idea.summary}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="label-mono text-muted-foreground">Looking for</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {idea.lookingFor.map((t) => (
              <span key={t} className="rounded-full bg-growth/10 px-2.5 py-1 text-xs font-medium text-growth">{t}</span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="label-mono text-muted-foreground">Posted by</div>
          <div className="mt-2 font-medium text-foreground">{idea.postedBy.name}</div>
          <div className="text-sm text-muted-foreground">{idea.postedBy.role}</div>
          <div className="mt-1 font-mono text-[11px] tracking-widest text-muted-foreground">{idea.postedBy.memberId}</div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
        <div className="flex items-center gap-1.5 text-sm text-growth">
          <Users2 className="h-4 w-4" /> {idea.interested} members interested
        </div>
        <div className="flex gap-2">
          <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-accent">Request intro</button>
          <button className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-4 py-2 text-sm font-semibold text-white shadow-glow-soft">
            I'm interested <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function PostIdeaDialog({ onClose }: { onClose: () => void }) {
  const [type, setType] = useState("startup");
  const [tags, setTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  return (
    <Dialog onClose={onClose}>
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-growth/15 text-growth">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Idea posted (preview)</h3>
          <p className="mt-2 text-sm text-muted-foreground">Your idea will appear in the hub after moderation. Members can now request intros.</p>
          <button onClick={onClose} className="mt-6 inline-flex rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft">Done</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-foreground">Post an idea</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 text-muted-foreground hover:bg-accent"><X className="h-4 w-4" /></button>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Share what you're building. Members can express interest and request intros.</p>

          <div className="mt-5 space-y-4">
            <Field label="Idea type">
              <div className="flex flex-wrap gap-2">
                {["startup", "business", "proven-concept"].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setType(t)}
                    className={`rounded-full px-3 py-1.5 label-mono transition-colors ${type === t ? "bg-gradient-electric text-white" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`}
                  >
                    {t.replace("-", " ")}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Title">
              <input required placeholder="A one-line description of your idea" className={fieldInputCls} />
            </Field>
            <Field label="Summary">
              <textarea required rows={3} placeholder="What problem, for whom, and why now?" className={`${fieldInputCls} resize-none`} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City">
                <select className={fieldInputCls}>
                  {cities.filter((c) => c !== "All cities").map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Stage">
                <select className={fieldInputCls}>
                  {ideaStages.filter((s) => s !== "All stages").map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Looking for (pick any)">
              <div className="flex flex-wrap gap-2">
                {lookingForTags.map((t) => {
                  const active = tags.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTags((prev) => active ? prev.filter((x) => x !== t) : [...prev, t])}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active ? "bg-growth text-growth-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>
          </div>

          <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
            <button type="button" onClick={onClose} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">Cancel</button>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2 text-sm font-semibold text-white shadow-glow-soft">
              Post idea <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

const fieldInputCls =
  "w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Dialog({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-border bg-background p-6 shadow-elevated sm:rounded-3xl sm:p-8"
      >
        {children}
      </div>
    </div>
  );
}
