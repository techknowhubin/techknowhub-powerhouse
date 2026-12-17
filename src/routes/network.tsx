import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Check, Filter, Flame, MapPin, Plus, Search, Sparkles, Users2, X } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Modal } from "@/components/ui/modal";
import { cities, ideas, ideaStages, ideaTypes, lookingForTags, type IdeaStage, type IdeaType } from "@/data/network";
import {
  createIdea,
  createIntroRequest,
  fetchIdeas,
  fetchUserIdeaInterests,
  toggleIdeaInterest,
  type IdeaWithId,
} from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/network")({
  beforeLoad: () => {
    if (!FEATURES.network) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.network ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Ideas Hub — TechKnowHub Network" },
      { name: "description", content: "Post startup and business ideas, express interest, request intros, and meet fellow members at partner venues across India." },
      { property: "og:title", content: "Ideas Hub — TechKnowHub Network" },
      { property: "og:description", content: "Where founders, operators and investors meet — one idea at a time." },
    ],
  }),
  component: NetworkPage,
});

function NetworkPage() {
  const { user } = useAuth();
  const { data: ideaList = ideas } = useQuery({
    queryKey: ["ideas"],
    queryFn: fetchIdeas,
    initialData: ideas,
  });
  const { data: myInterests = [] } = useQuery({
    queryKey: ["idea_interests", user?.id],
    queryFn: () => fetchUserIdeaInterests(user!.id),
    enabled: Boolean(user?.id),
  });
  const [q, setQ] = useState("");
  const [city, setCity] = useState<string>("All cities");
  const [type, setType] = useState<string>("All types");
  const [stage, setStage] = useState<string>("All stages");
  const [sort, setSort] = useState<"trending" | "newest" | "interested">("trending");
  const [openPost, setOpenPost] = useState(false);
  const [active, setActive] = useState<IdeaWithId | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("post") === "1") setOpenPost(true);
    }
  }, []);

  const filtered = useMemo(() => {
    let list = ideaList.filter((i) => {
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
  }, [ideaList, q, city, type, stage, sort]);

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
      {active && (
        <IdeaDetailDialog
          idea={active}
          isInterested={Boolean(active.id && myInterests.includes(active.id))}
          onClose={() => setActive(null)}
        />
      )}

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

function IdeaDetailDialog({
  idea,
  isInterested,
  onClose,
}: {
  idea: IdeaWithId;
  isInterested: boolean;
  onClose: () => void;
}) {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [toggling, setToggling] = useState(false);
  const [localInterested, setLocalInterested] = useState(isInterested);
  const [localCount, setLocalCount] = useState(idea.interested);
  const [showIntroForm, setShowIntroForm] = useState(false);
  const [requestType, setRequestType] = useState<"intro" | "mentor" | "investor" | "cofounder">("intro");
  const [introMsg, setIntroMsg] = useState("");
  const [sendingIntro, setSendingIntro] = useState(false);
  const [introSent, setIntroSent] = useState(false);

  async function handleInterest() {
    if (!user) {
      onClose();
      navigate({ to: "/login" });
      return;
    }
    if (!idea.id) return;
    setToggling(true);
    try {
      const next = await toggleIdeaInterest(user.id, idea.id, localInterested);
      setLocalInterested(next);
      setLocalCount((c) => (next ? c + 1 : Math.max(0, c - 1)));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["ideas"] }),
        queryClient.invalidateQueries({ queryKey: ["idea_interests", user.id] }),
      ]);
    } finally {
      setToggling(false);
    }
  }

  async function handleIntroSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) {
      onClose();
      navigate({ to: "/login" });
      return;
    }
    setSendingIntro(true);
    try {
      await createIntroRequest({
        senderId: user.id,
        senderName: profile?.full_name || user.email?.split("@")[0] || "Member",
        senderMemberId: profile?.member_id || "TKH-MEMBER",
        recipientMemberId: idea.postedBy.memberId,
        recipientName: idea.postedBy.name,
        ideaId: idea.id ?? null,
        ideaTitle: idea.title,
        requestType,
        message: introMsg,
      });
      setIntroSent(true);
      setShowIntroForm(false);
      await queryClient.invalidateQueries({ queryKey: ["intro_requests", user.id] });
    } finally {
      setSendingIntro(false);
    }
  }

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

      {introSent && (
        <div className="mt-4 rounded-xl border border-growth/30 bg-growth/10 px-4 py-3 text-sm text-growth">
          Intro request sent to {idea.postedBy.name}. Track it anytime in your Dashboard.
        </div>
      )}

      {showIntroForm && (
        <form onSubmit={handleIntroSubmit} className="mt-4 space-y-3 rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="label-mono text-primary">Request intro</span>
            <select
              value={requestType}
              onChange={(e) => setRequestType(e.target.value as typeof requestType)}
              className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium"
            >
              <option value="intro">General intro</option>
              <option value="cofounder">Co-founder fit</option>
              <option value="investor">Investor interest</option>
              <option value="mentor">Mentor / Advisor</option>
            </select>
          </div>
          <textarea
            required
            rows={2}
            value={introMsg}
            onChange={(e) => setIntroMsg(e.target.value)}
            placeholder={`Introduce yourself to ${idea.postedBy.name} and share how you can help...`}
            className={`${fieldInputCls} resize-none`}
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowIntroForm(false)} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium">
              Cancel
            </button>
            <button type="submit" disabled={sendingIntro} className="rounded-full bg-gradient-electric px-4 py-1.5 text-xs font-semibold text-white">
              {sendingIntro ? "Sending..." : "Send request"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
        <div className="flex items-center gap-1.5 text-sm text-growth">
          <Users2 className="h-4 w-4" /> {localCount} members interested
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (!user) {
                onClose();
                navigate({ to: "/login" });
                return;
              }
              setShowIntroForm((v) => !v);
            }}
            className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-accent"
          >
            Request intro
          </button>
          <button
            type="button"
            disabled={toggling}
            onClick={handleInterest}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              localInterested
                ? "border border-growth/30 bg-growth/15 text-growth"
                : "bg-gradient-electric text-white shadow-glow-soft"
            }`}
          >
            {localInterested ? <Check className="h-4 w-4" /> : null}
            {localInterested ? "Interested" : "I'm interested"}
            {!localInterested && <ArrowRight className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function PostIdeaDialog({ onClose }: { onClose: () => void }) {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [type, setType] = useState<IdeaType>("startup");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [city, setCity] = useState("Hyderabad");
  const [stage, setStage] = useState<IdeaStage>("Idea");
  const [tags, setTags] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) {
      onClose();
      navigate({ to: "/login" });
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await createIdea({
        authorId: user.id,
        postedByName: profile?.full_name || user.email?.split("@")[0] || "Founder",
        postedByRole: profile?.role || "Founder",
        postedByMemberId: profile?.member_id || "TKH-MEMBER",
        type,
        stage,
        title,
        summary,
        city,
        lookingFor: tags,
      });
      await queryClient.invalidateQueries({ queryKey: ["ideas"] });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to post idea.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog onClose={onClose}>
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-growth/15 text-growth">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Idea is live!</h3>
          <p className="mt-2 text-sm text-muted-foreground">Your idea is now published in the Ideas Hub. Members can express interest and request intros.</p>
          <button onClick={onClose} className="mt-6 inline-flex rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft">Done</button>
        </div>
      ) : !user ? (
        <div className="py-6 text-center">
          <h3 className="font-display text-xl font-semibold text-foreground">Sign in to post an idea</h3>
          <p className="mt-2 text-sm text-muted-foreground">Your Member ID is attached to every idea so founders, mentors, and investors can reach you.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => { onClose(); navigate({ to: "/login" }); }} className="rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft">Log in</button>
            <button onClick={() => { onClose(); navigate({ to: "/signup" }); }} className="rounded-full border border-border px-5 py-2.5 text-sm font-medium">Join Now</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-foreground">Post an idea</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 text-muted-foreground hover:bg-accent"><X className="h-4 w-4" /></button>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Share what you're building. Members can express interest and request intros.</p>

          {error && (
            <div className="mt-3 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
              {error}
            </div>
          )}

          <div className="mt-5 space-y-4">
            <Field label="Idea type">
              <div className="flex flex-wrap gap-2">
                {(["startup", "business", "proven-concept"] as const).map((t) => (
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
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A one-line description of your idea" className={fieldInputCls} />
            </Field>
            <Field label="Summary">
              <textarea required rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="What problem, for whom, and why now?" className={`${fieldInputCls} resize-none`} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City">
                <select value={city} onChange={(e) => setCity(e.target.value)} className={fieldInputCls}>
                  {cities.filter((c) => c !== "All cities").map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Stage">
                <select value={stage} onChange={(e) => setStage(e.target.value as IdeaStage)} className={fieldInputCls}>
                  {ideaStages.filter((s) => s !== "All stages").map((s) => <option key={s} value={s}>{s}</option>)}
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
            <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2 text-sm font-semibold text-white shadow-glow-soft disabled:opacity-60">
              {submitting ? "Posting..." : "Post idea"} <ArrowRight className="h-4 w-4" />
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
    <Modal onClose={onClose} size="lg" className="p-6 sm:p-8">
      {children}
    </Modal>
  );
}
