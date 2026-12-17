import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Download, Filter, LayoutGrid, List, Search, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Modal } from "@/components/ui/modal";
import { licenses, priceBuckets, resourceCategories, resources, type Resource } from "@/data/marketplace";
import { addResourceToCart, fetchResources } from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/marketplace")({
  beforeLoad: () => {
    if (!FEATURES.marketplace) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.marketplace ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Marketplace — TechKnowHub Resources" },
      { name: "description", content: "Templates, Notion systems, financial models, n8n workflows and business plans for Indian founders." },
      { property: "og:title", content: "Marketplace — TechKnowHub Resources" },
      { property: "og:description", content: "Ready-to-use resources built for Indian founders. Free, under ₹99, and full paid." },
    ],
  }),
  component: MarketplacePage,
});

type ViewMode = "card" | "table";

function MarketplacePage() {
  const { data: resourceList = resources } = useQuery({
    queryKey: ["resources"],
    queryFn: fetchResources,
    initialData: resources,
  });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [lic, setLic] = useState<string>("All");
  const [price, setPrice] = useState<string>("All");
  const [sort, setSort] = useState<"popular" | "newest" | "priceAsc" | "priceDesc">("popular");
  const [view, setView] = useState<ViewMode>("card");
  const [active, setActive] = useState<Resource | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search).get("price");
      if (p && (priceBuckets as readonly string[]).includes(p)) {
        setPrice(p);
      }
    }
  }, []);

  const filtered = useMemo(() => {
    let list = resourceList.filter((r) => {
      if (cat !== "All" && r.category !== cat) return false;
      if (lic !== "All" && r.license !== lic) return false;
      if (price === "Free" && r.price !== 0) return false;
      if (price === "Under ₹99" && !(r.price > 0 && r.price < 99)) return false;
      if (price === "₹99–₹499" && !(r.price >= 99 && r.price <= 499)) return false;
      if (price === "₹500+" && r.price < 500) return false;
      if (q && !`${r.title} ${r.category} ${r.summary}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "newest") list = [...list].sort((a, b) => (b.badge === "NEW" ? 1 : 0) - (a.badge === "NEW" ? 1 : 0));
    else list = [...list].sort((a, b) => b.downloads - a.downloads);
    return list;
  }, [resourceList, q, cat, lic, price, sort]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* Header */}
        <section className="relative overflow-hidden bg-surface">
          <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <span className="label-mono text-primary">Marketplace</span>
              <h1 className="mt-3 font-display text-[clamp(1.9rem,3.5vw+1rem,3rem)] font-semibold leading-tight text-foreground">
                Ready-to-use resources for{" "}
                <span className="text-gradient-electric">Indian founders.</span>
              </h1>
              <p className="mt-3 text-[15px] text-muted-foreground">
                Canva templates, Notion systems, financial models, n8n workflows, pitch decks and business plans — free, under ₹99, and full paid licenses.
              </p>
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
                  placeholder="Search resources..."
                  className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Chip label="Category" value={cat} onChange={setCat} options={resourceCategories as unknown as string[]} />
              <Chip label="License" value={lic} onChange={setLic} options={licenses as unknown as string[]} />
              <Chip label="Price" value={price} onChange={setPrice} options={priceBuckets as unknown as string[]} />
              <div className="ml-auto flex items-center gap-2">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="rounded-full border border-border bg-surface px-3 py-2 text-sm outline-none"
                >
                  <option value="popular">Popular</option>
                  <option value="newest">Newest</option>
                  <option value="priceAsc">Price: low → high</option>
                  <option value="priceDesc">Price: high → low</option>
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
            <span><span className="font-semibold text-foreground">{filtered.length}</span> resources</span>
            {(q || cat !== "All" || lic !== "All" || price !== "All") && (
              <button onClick={() => { setQ(""); setCat("All"); setLic("All"); setPrice("All"); }} className="inline-flex items-center gap-1 text-primary hover:underline">
                <Filter className="h-3.5 w-3.5" /> Clear filters
              </button>
            )}
          </div>

          {view === "card" ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((r) => (
                <button key={r.slug} onClick={() => setActive(r)} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft">
                  <ResourceThumb r={r} />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="label-mono text-muted-foreground">{r.category}</div>
                    <h3 className="mt-1.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-foreground">{r.title}</h3>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span className="font-display text-lg font-semibold text-foreground">{r.price === 0 ? "Free" : `₹${r.price}`}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                        <Star className="h-3.5 w-3.5 fill-current text-primary" /> {r.rating}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="bg-surface text-left">
                  <tr>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Resource</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Category</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">License</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Downloads</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Rating</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Price</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.slug} className="border-t border-border hover:bg-accent/50">
                      <td className="px-4 py-3">
                        <button onClick={() => setActive(r)} className="text-left font-medium text-foreground hover:text-primary">{r.title}</button>
                        <div className="text-xs text-muted-foreground">{r.formats.join(" · ")}</div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{r.category}</td>
                      <td className="px-4 py-3"><span className="rounded-full bg-accent px-2 py-0.5 text-xs">{r.license}</span></td>
                      <td className="px-4 py-3 text-muted-foreground">{r.downloads.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3"><span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-current text-primary" /> {r.rating}</span></td>
                      <td className="px-4 py-3 text-right font-display font-semibold">{r.price === 0 ? "Free" : `₹${r.price}`}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => setActive(r)} className="inline-flex items-center gap-1 rounded-full bg-gradient-electric px-3 py-1.5 text-xs font-semibold text-white">
                          {r.price === 0 ? "Get" : "Buy"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-16 text-center text-muted-foreground">No resources match your filters.</div>
          )}
        </section>
      </main>

      {active && <ResourceDetail resource={active} onClose={() => setActive(null)} />}
      <SiteFooter />
    </div>
  );
}

function ResourceThumb({ r }: { r: Resource }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-electric-deep">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)", backgroundSize: "16px 16px" }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-xl font-semibold uppercase tracking-wider text-white/85">{r.category.split(" ")[0]}</span>
      </div>
      {r.badge && (
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 label-mono ${r.badge === "FREE" ? "bg-growth text-growth-foreground" : r.badge === "HOT" ? "bg-coral text-coral-foreground" : "bg-white text-primary"}`}>
          {r.badge}
        </span>
      )}
      <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 label-mono text-white backdrop-blur">{r.license}</span>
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

function ResourceDetail({ resource, onClose }: { resource: Resource; onClose: () => void }) {
  const { user, refreshCartCount } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleAction() {
    if (!user) {
      onClose();
      navigate({ to: "/login" });
      return;
    }
    setAdding(true);
    try {
      await addResourceToCart(user.id, resource.slug);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cart", user.id] }),
        refreshCartCount(),
      ]);
      setAdded(true);
    } finally {
      setAdding(false);
    }
  }

  return (
    <Modal onClose={onClose} size="xl" ariaLabel={resource.title}>
      <div className="grid gap-0 md:grid-cols-2">
          <div className="relative">
            <ResourceThumb r={resource} />
            <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 text-white backdrop-blur hover:bg-black/60"><X className="h-4 w-4" /></button>
          </div>
          <div className="p-6 sm:p-8">
            <div className="label-mono text-primary">{resource.category}</div>
            <h2 className="mt-1 font-display text-2xl font-semibold text-foreground">{resource.title}</h2>
            <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-current text-primary" /> {resource.rating}</span>
              <span>·</span>
              <span>{resource.downloads.toLocaleString("en-IN")} downloads</span>
              <span>·</span>
              <span>Updated {resource.updated}</span>
            </div>
            <p className="mt-4 text-[15px] text-muted-foreground">{resource.summary}</p>

            <div className="mt-5">
              <div className="label-mono text-muted-foreground">What's inside</div>
              <ul className="mt-2 space-y-2 text-sm">
                {resource.includes.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {i}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="label-mono text-muted-foreground">Formats:</span>
              {resource.formats.map((f) => (
                <span key={f} className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground">{f}</span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <span className="font-display text-3xl font-semibold text-foreground">
                {resource.price === 0 ? "Free" : `₹${resource.price}`}
              </span>
              <button
                type="button"
                disabled={adding}
                onClick={handleAction}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added to cart
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />{" "}
                    {adding ? "Adding..." : resource.price === 0 ? "Add free kit" : "Add to cart"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
    </Modal>
  );
}
