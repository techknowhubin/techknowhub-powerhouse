import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { ServiceRequestForm } from "@/components/service-request-form";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Filter,
  Handshake,
  LayoutGrid,
  List,
  Megaphone,
  Palette,
  Printer,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Video,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Modal } from "@/components/ui/modal";
import {
  serviceCategories,
  serviceProviders,
  serviceTiers,
  services,
  type Service,
  type ServiceCategory,
} from "@/data/services";
import { fetchServices } from "@/lib/supabase/queries";

export const Route = createFileRoute("/services/")({
  validateSearch: (search: Record<string, unknown>): { category?: string; tier?: string } => ({
    ...(typeof search.category === "string" ? { category: search.category } : {}),
    ...(typeof search.tier === "string" ? { tier: search.tier } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Eco Solutions — Startup & Business Services in Bengaluru | TechKnowHub" },
      { name: "description", content: "27 fixed-scope services across 9 categories in Bengaluru — launch, legal, branding, web, marketing, automation, content, printing and interiors. In-house team or verified partners." },
      { property: "og:title", content: "Eco Solutions — Startup & Business Services in Bengaluru" },
      { property: "og:description", content: "One accountable partner in Bengaluru for launch, legal, branding, web, marketing, automation, printing and fit-outs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

type ViewMode = "card" | "table";
type SortMode = "recommended" | "priceAsc" | "priceDesc";

const categoryMeta: Record<ServiceCategory, { icon: LucideIcon; tint: string }> = {
  "Launch & Compliance": { icon: Rocket, tint: "bg-pastel-lavender" },
  "Legal & Documentation": { icon: Scale, tint: "bg-pastel-peach" },
  "Branding & Design": { icon: Palette, tint: "bg-pastel-coral" },
  "Website & Digital Presence": { icon: Zap, tint: "bg-pastel-mint" },
  "Marketing & Growth": { icon: Megaphone, tint: "bg-pastel-yellow" },
  "Automation & CRM": { icon: Workflow, tint: "bg-pastel-lavender" },
  "Content & Creative": { icon: Video, tint: "bg-pastel-coral" },
  "Printing & Packaging": { icon: Printer, tint: "bg-pastel-peach" },
  "Interiors & Fit-outs": { icon: Building2, tint: "bg-pastel-mint" },
};

const coreValues = [
  { title: "Single point of accountability", desc: "One team owns the outcome — even when a verified partner delivers the work." },
  { title: "Fixed scope, honest pricing", desc: "Every service lists deliverables and timeline upfront. No surprise line items." },
  { title: "Built for Indian realities", desc: "GST, ROC, local vendors, regional languages and city-level logistics — handled." },
  { title: "DIY-friendly by default", desc: "If a template gets you there, we'll point you to it instead of selling you a project." },
];

const workflow = [
  { n: "01", title: "Consult", desc: "A free 30-minute call to scope the outcome, timeline and budget." },
  { n: "02", title: "Build", desc: "In-house team or a matched verified partner executes against a fixed scope." },
  { n: "03", title: "Launch", desc: "Handover with files, access, training and a snag-list closure." },
  { n: "04", title: "Grow", desc: "Optional retainers and network intros to keep momentum after go-live." },
];

const PAGE_SIZE = 12;

function ServicesPage() {
  const { data: serviceList = services } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
    initialData: services,
  });
  const searchParams = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [q, setQ] = useState("");
  const cat =
    searchParams.category && (serviceCategories as readonly string[]).includes(searchParams.category)
      ? searchParams.category
      : "All";
  const setCat = (nextCat: string) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        category: nextCat === "All" ? undefined : nextCat,
      }),
      replace: true,
    });
  };
  const [provider, setProvider] = useState<string>("All");
  const [tier, setTier] = useState<string>("All");
  const [sort, setSort] = useState<SortMode>("recommended");
  const [view, setView] = useState<ViewMode>("card");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [requestTarget, setRequestTarget] = useState<{ open: boolean; service: Service | null }>({
    open: false,
    service: null,
  });

  useEffect(() => {
    if (searchParams.tier && (serviceTiers as readonly string[]).includes(searchParams.tier)) {
      setTier(searchParams.tier);
    }
  }, [searchParams.tier]);

  const filtered = useMemo(() => {
    let list = serviceList.filter((s) => {
      if (cat !== "All" && s.category !== cat) return false;
      if (provider !== "All" && s.provider !== provider) return false;
      if (tier !== "All" && s.tier !== tier) return false;
      if (q && !`${s.name} ${s.category} ${s.summary}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    return list;
  }, [serviceList, q, cat, provider, tier, sort]);

  useEffect(() => setVisible(PAGE_SIZE), [q, cat, provider, tier, sort]);

  const shown = filtered.slice(0, visible);
  const hasFilters = q !== "" || cat !== "All" || provider !== "All" || tier !== "All";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative px-4 pb-12 pt-14 sm:px-8 lg:px-14 lg:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Eco Solutions · Services
            </span>
            <h1 className="mt-6 text-display-xl text-foreground">
              Services from idea to <span className="text-gradient-electric">execution.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] text-muted-foreground sm:text-base">
              Nine categories, 27 services — launch and legal to marketing, printing and interior
              fit-outs. Delivered by our in-house team or verified partners, with TechKnowHub as your
              single point of accountability.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-semibold text-background transition-transform hover:scale-[1.02]"
              >
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#browse"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Browse all services
              </a>
            </div>
          </div>

          {/* Category quick chips */}
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-2.5">
            {(serviceCategories.filter((c) => c !== "All") as ServiceCategory[]).map((c) => {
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

        {/* Vision / Mission — pastel blocks */}
        <section className="px-4 py-8 sm:px-8 lg:px-14">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
            <div className="rounded-[32px] bg-pastel-yellow p-8 shadow-card sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
                <Target className="h-3.5 w-3.5" /> Our vision
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                1,000+ Indian businesses launched and growing by 2030.
              </h2>
              <p className="mt-3 max-w-md text-[15px] opacity-80">
                Not just tech startups — cafés, studios, D2C brands, clinics and local service
                businesses. If it needs building, it belongs in this ecosystem.
              </p>
            </div>
            <div className="rounded-[32px] bg-pastel-lavender p-8 shadow-card sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
                <Rocket className="h-3.5 w-3.5" /> Our mission
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Make execution the easy part.
              </h2>
              <p className="mt-3 max-w-md text-[15px] opacity-80">
                Bundle every service a founder needs into one accountable place — priced fairly,
                scoped clearly, delivered on time, city by city.
              </p>
            </div>
          </div>

          {/* Core values */}
          <div className="mx-auto mt-5 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v, i) => {
              const chips = ["bg-pastel-mint", "bg-pastel-coral", "bg-pastel-peach", "bg-pastel-yellow"];
              return (
                <div key={v.title} className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${chips[i % 4]}`}>
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sticky filters */}
        <section id="browse" className="sticky top-16 z-30 mt-8 scroll-mt-20 border-y border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search services..."
                  className="w-full rounded-full border border-border bg-surface py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Chip label="Category" value={cat} onChange={setCat} options={serviceCategories as unknown as string[]} />
              <Chip label="Delivered by" value={provider} onChange={setProvider} options={serviceProviders as unknown as string[]} />
              <Chip label="Tier" value={tier} onChange={setTier} options={serviceTiers as unknown as string[]} />
              <div className="ml-auto flex items-center gap-2">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="rounded-full border border-border bg-surface px-3 py-2 text-sm outline-none"
                >
                  <option value="recommended">Recommended</option>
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
            <span>
              <span className="font-semibold text-foreground">{filtered.length}</span> services
            </span>
            {hasFilters && (
              <button
                onClick={() => { setQ(""); setCat("All"); setProvider("All"); setTier("All"); }}
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <Filter className="h-3.5 w-3.5" /> Clear filters
              </button>
            )}
          </div>

          {view === "card" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((s) => (
                <ServiceCard
                  key={s.slug}
                  service={s}
                  onRequest={() => setRequestTarget({ open: true, service: s })}
                />
              ))}
              <NotSureCard onOpen={() => setRequestTarget({ open: true, service: null })} />
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
              <table className="w-full min-w-[820px] text-sm">
                <thead className="bg-surface text-left">
                  <tr>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Service</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Category</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Delivered by</th>
                    <th className="px-4 py-3 font-medium text-muted-foreground">Timeline</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">From</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {shown.map((s) => (
                    <tr key={s.slug} className="border-t border-border hover:bg-accent/50">
                      <td className="px-4 py-3">
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="text-left font-medium text-foreground hover:text-primary"
                        >
                          {s.name}
                        </Link>
                        <div className="max-w-[280px] truncate text-xs text-muted-foreground">{s.summary}</div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{s.category}</td>
                      <td className="px-4 py-3">
                        <ProviderBadge provider={s.provider} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{s.timeline}</td>
                      <td className="px-4 py-3 text-right font-display font-semibold text-foreground">
                        ₹{s.price.toLocaleString("en-IN")}
                        <span className="ml-0.5 text-[11px] font-normal text-muted-foreground">{priceSuffix(s)}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setRequestTarget({ open: true, service: s })}
                          className="inline-flex items-center gap-1 rounded-full bg-gradient-electric px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Request this service
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-16 text-center text-muted-foreground">
              No services match your filters.
            </div>
          )}

          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
              >
                Load more services <ArrowRight className="h-4 w-4" />
              </button>
              <div className="mt-3 text-xs text-muted-foreground">
                Showing {shown.length} of {filtered.length}
              </div>
            </div>
          )}
        </section>

        {/* Workflow */}
        <section className="px-4 py-12 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="label-mono text-primary">How we work</span>
            <h2 className="mt-2 text-display-xl text-foreground">Consult → Build → Launch → Grow.</h2>
          </div>
          <ol className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((w, i) => {
              const tint = ["bg-pastel-lavender", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-peach"][i % 4];
              return (
                <li key={w.n} className={`rounded-3xl p-6 shadow-card ${tint}`}>
                  <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                    {w.n}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{w.title}</h3>
                  <p className="mt-1.5 text-sm opacity-80">{w.desc}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Enquiry band + partner card */}
        <section className="px-4 pb-20 pt-6 sm:px-8 lg:px-14">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[32px] bg-pastel-coral p-8 shadow-card sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
                Free consultation
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Tell us what you're building.
              </h2>
              <p className="mt-3 max-w-lg text-[15px] opacity-80">
                A 30-minute call, a clear scope and a fixed quote. If a ₹99 template solves it
                instead, we'll say so.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
                >
                  Book a consultation <ArrowRight className="h-4 w-4" />
                </Link>
                {FEATURES.marketplace && (
                  <Link
                    to="/marketplace"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-background"
                  >
                    Try the DIY route
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[32px] border border-border bg-card p-8 shadow-card">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-electric text-white shadow-glow-soft">
                  <Handshake className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  Become a service partner
                </h3>
                <p className="mt-2.5 text-sm text-muted-foreground">
                  Printer, interior contractor, CA, agency or studio? Get matched with founders in
                  your city and grow through the ecosystem.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {["Qualified, scoped leads", "Verified Partner badge", "Payment protection on projects"].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Apply as a partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {requestTarget.open && (
        <ServiceRequestModal
          service={requestTarget.service}
          serviceList={serviceList}
          onClose={() => setRequestTarget({ open: false, service: null })}
        />
      )}
      <SiteFooter />
    </div>
  );
}

function priceSuffix(s: Service) {
  if (s.priceUnit === "one-time") return " one-time";
  if (s.priceUnit === "onwards") return " onwards";
  return s.priceUnit;
}

function ProviderBadge({ provider }: { provider: Service["provider"] }) {
  const inhouse = provider === "In-house Team";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
        inhouse ? "bg-primary/10 text-primary" : "bg-growth/15 text-growth"
      }`}
    >
      <ShieldCheck className="h-3 w-3" /> {provider}
    </span>
  );
}

function ServiceCard({ service, onRequest }: { service: Service; onRequest: () => void }) {
  const meta = categoryMeta[service.category];
  const Icon = meta.icon;
  return (
    <div className="group flex flex-col rounded-3xl border border-border bg-card p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated">
      <Link to="/services/$slug" params={{ slug: service.slug }} className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-card ${meta.tint}`}>
            <Icon className="h-5 w-5" />
          </span>
          {service.popular && (
            <span className="rounded-full bg-coral px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-coral-foreground">
              Popular
            </span>
          )}
        </div>
        <div className="label-mono mt-4 text-muted-foreground">{service.category}</div>
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {service.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">{service.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <ProviderBadge provider={service.provider} />
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
            {service.tier}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
          <span className="font-display text-lg font-semibold text-foreground">
            ₹{service.price.toLocaleString("en-IN")}
            <span className="ml-0.5 text-[11px] font-normal text-muted-foreground">{priceSuffix(service)}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {service.timeline}
          </span>
        </div>
      </Link>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={onRequest}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-electric px-4 py-2 text-xs font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01]"
        >
          Request this service <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <Link
          to="/services/$slug"
          params={{ slug: service.slug }}
          className="rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent"
        >
          Details
        </Link>
      </div>
    </div>
  );
}

function NotSureCard({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="flex flex-col justify-between rounded-3xl border border-dashed border-primary/40 bg-pastel-lavender/60 p-6 text-left shadow-card">
      <div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-background/80 shadow-card">
          <Sparkles className="h-5 w-5 text-primary" />
        </span>
        <div className="label-mono mt-4 text-primary">Custom &amp; Advisory</div>
        <h3 className="mt-1.5 font-display text-xl font-semibold text-foreground">
          Not sure? Ask us
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Tell us what your Bengaluru startup or business needs and we&apos;ll recommend the right scope, timeline, and budget.
        </p>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
      >
        Ask our team <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function ServiceRequestModal({
  service,
  serviceList,
  onClose,
}: {
  service: Service | null;
  serviceList: Service[];
  onClose: () => void;
}) {
  const meta = service ? categoryMeta[service.category] : null;
  const Icon = meta?.icon ?? Sparkles;

  return (
    <Modal onClose={onClose} size="xl" ariaLabel={service?.name ?? "Request a service"}>
      <div className="grid gap-0 md:grid-cols-[0.95fr_1.45fr]">
        <div className={`relative flex flex-col p-7 sm:p-8 ${meta?.tint ?? "bg-pastel-lavender"} md:rounded-l-3xl`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 rounded-full bg-black/30 p-1.5 text-white backdrop-blur hover:bg-black/50"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-background/80 shadow-card">
            <Icon className="h-6 w-6" />
          </span>
          <div className="label-mono mt-5 opacity-70">{service?.category ?? "Custom Consultation"}</div>
          <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {service?.name ?? "Tell us what you need"}
          </h2>
          {service ? (
            <>
              <div className="mt-5 rounded-2xl bg-background/75 p-4 backdrop-blur">
                <div className="label-mono opacity-70">Starting at</div>
                <div className="mt-1 font-display text-2xl font-semibold">
                  ₹{service.price.toLocaleString("en-IN")}
                  <span className="ml-1 text-xs font-normal opacity-70">{priceSuffix(service)}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs opacity-80">
                  <Clock className="h-3.5 w-3.5" /> {service.timeline}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <ProviderBadge provider={service.provider} />
              </div>
              <ul className="mt-5 space-y-2 text-xs">
                {service.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> {d}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-4 text-sm opacity-80">
              Share your business goals, timeline, and budget. Our Bengaluru solutions team will suggest the right service package or custom scope within 24 hours.
            </p>
          )}
        </div>

        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <ServiceRequestForm preselectedService={service} serviceList={serviceList} />
        </div>
      </div>
    </Modal>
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
