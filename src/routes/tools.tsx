import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Bookmark,
  Bot,
  Calculator,
  Check,
  Code2,
  ExternalLink,
  Filter,
  LayoutGrid,
  List,
  Megaphone,
  NotebookPen,
  Palette,
  Scale,
  Search,
  ShieldCheck,
  Star,
  Target,
  Truck,
  Users2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Modal } from "@/components/ui/modal";
import {
  bestForOptions,
  pricingModels,
  toolCategories,
  tools,
  type Tool,
  type ToolCategory,
} from "@/data/tools";
import { fetchTools, fetchUserSavedTools, toggleSavedTool } from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/tools")({
  beforeLoad: () => {
    if (!FEATURES.tools) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.tools ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Tools Directory — Curated Software for Indian Businesses | TechKnowHub" },
      { name: "description", content: "30+ hand-picked tools across 10 categories — design, marketing, finance, legal, dev, HR, ops and AI — with pricing-model and best-for filters." },
      { property: "og:title", content: "Tools Directory — TechKnowHub" },
      { property: "og:description", content: "The stack we actually recommend. Honest curation, clear pricing, India-friendly picks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ToolsPage,
});

type ViewMode = "card" | "table";
type SortMode = "recommended" | "rating" | "name";

const categoryMeta: Record<ToolCategory, { icon: LucideIcon; tint: string }> = {
  "Design & Creative": { icon: Palette, tint: "bg-pastel-coral" },
  "Marketing & Social": { icon: Megaphone, tint: "bg-pastel-yellow" },
  "Sales & CRM": { icon: Target, tint: "bg-pastel-lavender" },
  "Finance & Accounting": { icon: Calculator, tint: "bg-pastel-mint" },
  "Legal & Compliance": { icon: Scale, tint: "bg-pastel-peach" },
  "Productivity & Docs": { icon: NotebookPen, tint: "bg-pastel-lavender" },
  "Development & No-code": { icon: Code2, tint: "bg-pastel-mint" },
  "HR & Hiring": { icon: Users2, tint: "bg-pastel-yellow" },
  "Operations & Logistics": { icon: Truck, tint: "bg-pastel-peach" },
  "AI Tools": { icon: Bot, tint: "bg-pastel-coral" },
};

const PAGE_SIZE = 12;

function ToolsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: toolList = tools } = useQuery({
    queryKey: ["tools"],
    queryFn: fetchTools,
    initialData: tools,
  });
  const { data: savedSlugs = [] } = useQuery({
    queryKey: ["saved_tools", user?.id],
    queryFn: () => fetchUserSavedTools(user!.id),
    enabled: Boolean(user?.id),
  });
  const saveMutation = useMutation({
    mutationFn: ({ slug, saved }: { slug: string; saved: boolean }) =>
      toggleSavedTool(user!.id, slug, saved),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["saved_tools", user?.id] });
    },
  });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [pricing, setPricing] = useState<string>("All");
  const [bestFor, setBestFor] = useState<string>("All");
  const [sort, setSort] = useState<SortMode>("recommended");
  const [view, setView] = useState<ViewMode>("card");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [active, setActive] = useState<Tool | null>(null);

  const filtered = useMemo(() => {
    let list = toolList.filter((t) => {
      if (cat !== "All" && t.category !== cat) return false;
      if (pricing !== "All" && t.pricing !== pricing) return false;
      if (bestFor !== "All" && !t.bestFor.includes(bestFor)) return false;
      if (q && !`${t.name} ${t.category} ${t.tagline} ${t.bestFor.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [toolList, q, cat, pricing, bestFor, sort]);

  useEffect(() => setVisible(PAGE_SIZE), [q, cat, pricing, bestFor, sort]);

  const shown = filtered.slice(0, visible);
  const hasFilters = q !== "" || cat !== "All" || pricing !== "All" || bestFor !== "All";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* Hero — white canvas, pastel accents, display type (matches homepage) */}
        <section className="relative px-4 pb-12 pt-14 sm:px-8 lg:px-14 lg:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Tools Directory
            </span>
            <h1 className="mt-6 text-display-xl text-foreground">
              The stack we <span className="text-gradient-electric">actually recommend.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] text-muted-foreground sm:text-base">
              Hand-picked tools for every part of running a business — design, marketing, finance,
              legal, dev, HR, ops and AI. Curated for Indian founders, with honest pricing notes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {["30+ curated tools", "10 categories", "India-friendly picks", "Zero paid rankings"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Category quick-nav — pastel chips */}
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-2.5">
            {(toolCategories.filter((c) => c !== "All") as ToolCategory[]).map((c) => {
              const meta = categoryMeta[c];
              const Icon = meta.icon;
              const isActive = cat === c;
              return (
                <a
                  key={c}
                  href="#browse"
                  onClick={() => setCat(isActive ? "All" : c)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated ${meta.tint} ${isActive ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""}`}
                >
                  <Icon className="h-3.5 w-3.5" /> {c}
                </a>
              );
            })}
          </div>
        </section>

        {/* Sticky filter bar */}
        <section id="browse" className="sticky top-16 z-30 scroll-mt-20 border-y border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search tools..."
                  className="w-full rounded-full border border-border bg-surface py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Chip label="Category" value={cat} onChange={setCat} options={toolCategories as unknown as string[]} />
              <Chip label="Pricing" value={pricing} onChange={setPricing} options={pricingModels as unknown as string[]} />
              <Chip label="Best for" value={bestFor} onChange={setBestFor} options={bestForOptions as unknown as string[]} />
              <div className="ml-auto flex items-center gap-2">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="rounded-full border border-border bg-surface px-3 py-2 text-sm outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Top rated</option>
                  <option value="name">Name A–Z</option>
                </select>
                <div className="inline-flex rounded-full border border-border bg-surface p-1">
                  <button
                    onClick={() => setView("card")}
                    aria-label="Card view"
                    className={`rounded-full p-1.5 ${view === "card" ? "bg-gradient-electric text-white" : "text-muted-foreground"}`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setView("table")}
                    aria-label="Table view"
                    className={`rounded-full p-1.5 ${view === "table" ? "bg-gradient-electric text-white" : "text-muted-foreground"}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              <span className="font-semibold text-foreground">{filtered.length}</span> tools
            </span>
            {hasFilters && (
              <button
                onClick={() => { setQ(""); setCat("All"); setPricing("All"); setBestFor("All"); }}
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <Filter className="h-3.5 w-3.5" /> Clear filters
              </button>
            )}
          </div>

          {view === "card" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((t) => (
                <ToolCard key={t.slug} tool={t} onOpen={() => setActive(t)} />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="bg-surface text-left">
                  <tr>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Tool</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Category</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Pricing</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Best for</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Rating</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {shown.map((t) => {
                    const Icon = categoryMeta[t.category].icon;
                    return (
                      <tr key={t.slug} className="border-t border-border hover:bg-accent/50">
                        <td className="px-4 py-3">
                          <button onClick={() => setActive(t)} className="flex items-center gap-3 text-left">
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${categoryMeta[t.category].tint}`}>
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block font-medium text-foreground hover:text-primary">{t.name}</span>
                              <span className="block max-w-[220px] truncate text-xs text-muted-foreground">{t.tagline}</span>
                            </span>
                          </button>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{t.category}</td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">{t.pricing}</span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{t.bestFor[0]}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-current text-primary" /> {t.rating}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => setActive(t)}
                            className="inline-flex items-center gap-1 rounded-full bg-gradient-electric px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            View <ExternalLink className="h-3 w-3" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-16 text-center text-muted-foreground">
              No tools match your filters.
            </div>
          )}

          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
              >
                Load more tools <ArrowRight className="h-4 w-4" />
              </button>
              <div className="mt-3 text-xs text-muted-foreground">
                Showing {shown.length} of {filtered.length}
              </div>
            </div>
          )}

          {/* Affiliate disclosure */}
          <div className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p>
              <span className="font-semibold text-foreground">Independent curation.</span> Some
              "Visit Tool" links are affiliate links — they may earn us a commission at no cost to
              you. Affiliate status never affects a tool's ranking, rating or inclusion, and every
              affiliate link is marked.
            </p>
          </div>
        </section>

        {/* Bottom CTA — pastel block like homepage */}
        <section className="px-4 pb-20 pt-4 sm:px-8 lg:px-14">
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-[32px] bg-pastel-mint p-8 shadow-card sm:p-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
                Not sure what to pick?
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Get a free stack consult for your business.
              </h2>
              <p className="mt-3 max-w-lg text-[15px] opacity-80">
                Tell us what you're building and we'll recommend the exact tools — and set them up
                for you through Eco Solutions if you'd rather not DIY.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
              >
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/marketplace"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-background"
              >
                Browse DIY resources
              </Link>
            </div>
          </div>
        </section>
      </main>

      {active && <ToolDetail tool={active} onClose={() => setActive(null)} />}
      <SiteFooter />
    </div>
  );
}

function ToolCard({ tool, onOpen }: { tool: Tool; onOpen: () => void }) {
  const meta = categoryMeta[tool.category];
  const Icon = meta.icon;
  return (
    <button
      onClick={onOpen}
      className="group flex flex-col rounded-3xl border border-border bg-card p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-card ${meta.tint}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
          {tool.pricing}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-foreground group-hover:text-primary">
        {tool.name}
      </h3>
      <div className="label-mono mt-1 text-muted-foreground">{tool.category}</div>
      <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">{tool.tagline}</p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-current text-primary" /> {tool.rating} · {tool.users}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
          Details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

function ToolDetail({ tool, onClose }: { tool: Tool; onClose: () => void }) {
  const meta = categoryMeta[tool.category];
  const Icon = meta.icon;
  return (
    <Modal onClose={onClose} size="xl" ariaLabel={tool.name}>
      <div className="grid gap-0 md:grid-cols-[1fr_1.4fr]">
          {/* Pastel side panel */}
          <div className={`relative flex flex-col p-7 sm:p-8 ${meta.tint} md:rounded-l-3xl`}>
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full bg-black/30 p-1.5 text-white backdrop-blur hover:bg-black/50 md:left-auto"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-background/80 shadow-card">
              <Icon className="h-7 w-7" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight">{tool.name}</h2>
            <div className="label-mono mt-1.5 opacity-70">{tool.category}</div>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current" /> {tool.rating} community rating
              </div>
              <div className="flex items-center gap-2">
                <Users2 className="h-4 w-4" /> {tool.users}
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-background/70 p-4 backdrop-blur">
              <div className="label-mono opacity-70">Pricing</div>
              <div className="mt-1 font-display text-lg font-semibold">{tool.pricing}</div>
              <div className="text-xs opacity-80">{tool.pricingDetail}</div>
            </div>
          </div>

          {/* Content side */}
          <div className="p-6 sm:p-8">
            <p className="text-[15px] text-muted-foreground">{tool.tagline}</p>

            <div className="mt-6">
              <div className="label-mono text-muted-foreground">Why we recommend it</div>
              <ul className="mt-3 space-y-2.5 text-sm">
                {tool.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <div className="label-mono text-muted-foreground">Best for</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {tool.bestFor.map((b) => (
                  <span key={b} className="rounded-full bg-pastel-lavender px-3 py-1 text-xs font-medium">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02]"
                >
                  Visit Tool <ExternalLink className="h-4 w-4" />
                </a>
                <SaveToolButton toolSlug={tool.slug} />
              </div>
              {tool.affiliate && (
                <span className="text-[11px] text-muted-foreground">
                  Affiliate link — supports TechKnowHub at no cost to you.
                </span>
              )}
            </div>
          </div>
        </div>
    </Modal>
  );
}

function SaveToolButton({ toolSlug }: { toolSlug: string }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: savedSlugs = [] } = useQuery({
    queryKey: ["saved_tools", user?.id],
    queryFn: () => fetchUserSavedTools(user!.id),
    enabled: Boolean(user?.id),
  });
  const isSaved = savedSlugs.includes(toolSlug);
  const mutation = useMutation({
    mutationFn: () => toggleSavedTool(user!.id, toolSlug, isSaved),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["saved_tools", user?.id] });
    },
  });

  return (
    <button
      type="button"
      disabled={mutation.isPending}
      onClick={() => {
        if (!user) {
          navigate({ to: "/login" });
          return;
        }
        mutation.mutate();
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-sm font-medium transition-colors ${
        isSaved
          ? "border-primary/40 bg-primary/10 text-primary"
          : "border-border bg-surface text-foreground hover:bg-accent"
      }`}
    >
      <Bookmark className="h-4 w-4" />
      {isSaved ? "Saved in Stack" : "Save to Stack"}
    </button>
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
