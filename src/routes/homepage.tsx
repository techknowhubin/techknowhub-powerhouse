import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Handshake,
  Layers,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnimatedHero } from "@/components/animated-hero";
import {
  marketplaceCategories,
  solutionOfferings,
  type MarketplaceCategory,
  type SolutionOffering,
} from "@/data/marketplace-solutions";
import {
  formatPriceLabel,
  SolutionDetailModal,
  type ConfiguredRequirement,
} from "@/components/homepage-marketplace/solution-detail-modal";
import { RequirementCartDrawer } from "@/components/homepage-marketplace/requirement-cart-drawer";

export const Route = createFileRoute("/homepage")({
  head: () => ({
    meta: [
      { title: "TechKnowHub — Business Solutions Marketplace & Startup Ecosystem" },
      {
        name: "description",
        content:
          "One platform. Multiple business solutions. Explore Print & Production, Branding, Websites & Tech, Digital Marketing, Automation & AI, Corporate Gifting, Startup Enablement, and Custom Solutions.",
      },
      { property: "og:title", content: "TechKnowHub — Business Solutions Marketplace" },
      {
        property: "og:description",
        content:
          "Discover, compare, configure, and combine business solutions across 8 categories under one accountable platform.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MarketplaceHomepage,
});

const whyTechKnowHub = [
  {
    title: "One platform, 8 solution pillars",
    desc: "From print, branding, and corporate gifting to websites, AI automation, and startup compliance — no fragmented vendor chasing.",
    tint: "bg-pastel-lavender",
  },
  {
    title: "Transparent, category-fit pricing",
    desc: "Clear starting prices where fixed, MOQ where applicable, and strict separation of ad spend, hosting, or recurring SaaS fees.",
    tint: "bg-pastel-mint",
  },
  {
    title: "In-house & Verified Partners",
    desc: "Core tech, brand, and automation delivered in-house; specialized production and compliance executed by vetted partners with TechKnowHub accountability.",
    tint: "bg-pastel-peach",
  },
  {
    title: "Combined requirement builder",
    desc: "Configure multiple solutions across categories and submit one consolidated enquiry for a unified timeline and quote.",
    tint: "bg-pastel-yellow",
  },
];

function MarketplaceHomepage() {
  const [cart, setCart] = useState<ConfiguredRequirement[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeOffering, setActiveOffering] = useState<SolutionOffering | null>(null);

  const handleAddToCart = (item: ConfiguredRequirement, openDrawer = false) => {
    setCart((prev) => [...prev, item]);
    if (openDrawer) setDrawerOpen(true);
  };

  const quickAddDefault = (offering: SolutionOffering, category: MarketplaceCategory) => {
    const defaults = Object.fromEntries(category.configFields.map((f) => [f.label, f.defaultValue]));
    handleAddToCart(
      {
        uid: `${offering.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        offering,
        categoryName: category.name,
        options: defaults,
      },
      false,
    );
  };

  const activeCategory = activeOffering
    ? marketplaceCategories.find((c) => c.id === activeOffering.categoryId) ?? null
    : null;

  const relatedOfferings = activeOffering
    ? solutionOfferings.filter(
        (o) => o.categoryId === activeOffering.categoryId && o.id !== activeOffering.id,
      )
    : [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main>
        {/* Preserved Hero */}
        <AnimatedHero />

        {/* Marketplace Positioning & Quick Actions Strip */}
        <section className="border-y border-border/60 bg-surface/60 px-4 py-8 sm:px-8 lg:px-14">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <span className="label-mono text-primary">Business Solutions Marketplace</span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                One platform. Multiple business solutions.
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Everything startups, MSMEs, and growing organisations need — discover, configure, and combine solutions in one enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02]"
              >
                Explore Solutions <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                <ClipboardList className="h-4 w-4 text-primary" />
                Enquiry Builder ({cart.length})
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Submit Requirement
              </Link>
            </div>
          </div>
        </section>

        {/* 8 Business Solution Categories Grid */}
        <section id="categories" className="px-4 py-16 sm:px-8 lg:px-14 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="label-mono text-primary">8 Solution Categories</span>
            <h2 className="mt-2 text-display-xl text-foreground">
              Find what your business needs
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground">
              Every category carries equal priority — from physical production and gifting to software, growth, AI automation, and startup enablement.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {marketplaceCategories.map((cat) => {
              const Icon = cat.icon;
              const count = solutionOfferings.filter((o) => o.categoryId === cat.id).length;
              return (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-card ${cat.tint}`}>
                        <Icon className="h-5 w-5 text-foreground" />
                      </span>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                        {count} offerings
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground group-hover:text-primary">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{cat.shortDesc}</p>
                  </div>
                  <div className="mt-5 border-t border-border pt-3">
                    <div className="text-[11px] text-muted-foreground">{cat.pricingNote}</div>
                    <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Explore Category <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* 8 Category-Wise Horizontal Service Sliders */}
        <section className="space-y-14 bg-surface/40 px-4 py-16 sm:px-8 lg:px-14 lg:py-20">
          {marketplaceCategories.map((cat) => {
            const items = solutionOfferings.filter((o) => o.categoryId === cat.id);
            return (
              <CategoryCarouselSection
                key={cat.id}
                category={cat}
                items={items}
                onExplore={(offering) => setActiveOffering(offering)}
                onQuickAdd={(offering) => quickAddDefault(offering, cat)}
              />
            );
          })}
        </section>

        {/* Startup Ecosystem & Enablement */}
        <section className="px-4 py-16 sm:px-8 lg:px-14 lg:py-20">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-border bg-card p-8 shadow-card sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 label-mono text-primary">
                  <Rocket className="h-3.5 w-3.5" /> Startup &amp; Business Enablement
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                  Business solutions connected with real startup enablement.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  Beyond individual deliverables, TechKnowHub supports early-stage founders and MSMEs with company incorporation, DPIIT recognition, legal documentation, pitch deck development, GTM planning, and operational systems.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
                  >
                    Browse All Services <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/guidebook"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
                  >
                    <Sparkles className="h-4 w-4 text-primary" /> Free Investor Guidebook
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Launch & Legal Readiness",
                    desc: "Pvt Ltd / LLP, GST, DPIIT, Founders' Agreements & Trademarks.",
                    tint: "bg-pastel-mint",
                  },
                  {
                    icon: Handshake,
                    title: "GTM & Pitch Support",
                    desc: "Investor pitch decks, positioning, and 90-day launch roadmaps.",
                    tint: "bg-pastel-lavender",
                  },
                  {
                    icon: Layers,
                    title: "Multi-Solution Bundles",
                    desc: "Combine legal, brand, web, print & automation in one scope.",
                    tint: "bg-pastel-peach",
                  },
                  {
                    icon: Clock,
                    title: "Single Accountability",
                    desc: "Track every milestone and quote from your TechKnowHub Dashboard.",
                    tint: "bg-pastel-yellow",
                  },
                ].map((card) => {
                  const CIcon = card.icon;
                  return (
                    <div key={card.title} className={`rounded-3xl p-5 ${card.tint}`}>
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-background/80 shadow-card">
                        <CIcon className="h-4 w-4 text-primary" />
                      </div>
                      <h3 className="mt-3 font-display text-base font-semibold">{card.title}</h3>
                      <p className="mt-1 text-xs opacity-80">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Why TechKnowHub */}
        <section className="bg-surface/50 px-4 py-16 sm:px-8 lg:px-14 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <span className="label-mono text-primary">Why TechKnowHub</span>
              <h2 className="mt-2 text-display-xl text-foreground">
                Built for clarity across every stage of business
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyTechKnowHub.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-6 shadow-card"
                >
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.tint}`}>
                    <Check className="h-4 w-4 text-foreground" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-16 sm:px-8 lg:px-14 lg:py-20">
          <div className="mx-auto max-w-5xl rounded-[32px] bg-gradient-electric p-8 text-center text-white shadow-glow sm:p-14">
            <span className="label-mono text-white/80">Ready to build or scale?</span>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Combine the solutions you need in one enquiry.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
              Select offerings from any of the 8 categories, configure your options, and get a unified scope and quote from our team.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-transform hover:scale-[1.02]"
              >
                <ClipboardList className="h-4 w-4 text-primary" />
                Open Enquiry Builder ({cart.length})
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                Submit Custom Requirement
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Enquiry Builder Pill */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-electric px-5 py-3 text-sm font-semibold text-white shadow-elevated transition-transform hover:scale-[1.03]"
        >
          <ClipboardList className="h-4 w-4" />
          <span>Enquiry Builder</span>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 font-mono text-xs font-bold text-primary">
            {cart.length}
          </span>
        </button>
      </div>

      {activeOffering && activeCategory && (
        <SolutionDetailModal
          offering={activeOffering}
          category={activeCategory}
          related={relatedOfferings}
          onClose={() => setActiveOffering(null)}
          onAddToCart={handleAddToCart}
          onSelectRelated={(next) => setActiveOffering(next)}
        />
      )}

      <RequirementCartDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        items={cart}
        onRemove={(uid) => setCart((prev) => prev.filter((i) => i.uid !== uid))}
        onClear={() => setCart([])}
      />

      <SiteFooter />
    </div>
  );
}

function CategoryCarouselSection({
  category,
  items,
  onExplore,
  onQuickAdd,
}: {
  category: MarketplaceCategory;
  items: SolutionOffering[];
  onExplore: (offering: SolutionOffering) => void;
  onQuickAdd: (offering: SolutionOffering) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const Icon = category.icon;

  const scrollBy = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({ left: direction === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <div id={`cat-${category.id}`} className="mx-auto max-w-7xl scroll-mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex items-start gap-3.5">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-card ${category.tint}`}>
            <Icon className="h-5 w-5 text-foreground" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-2xl font-semibold text-foreground">{category.name}</h3>
              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {category.pricingNote}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{category.shortDesc}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy("left")}
            aria-label={`Scroll ${category.name} left`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy("right")}
            aria-label={`Scroll ${category.name} right`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <Link
            to="/services"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Explore All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Horizontal Carousel with partial next-card preview */}
      <div
        ref={scrollerRef}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/40 hover:shadow-elevated sm:w-[47%] lg:w-[31.5%]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="label-mono text-primary">{category.name}</span>
                {item.provider && (
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {item.provider}
                  </span>
                )}
              </div>

              <h4 className="mt-2.5 font-display text-lg font-semibold leading-snug text-foreground">
                {item.name}
              </h4>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>

              <div className="mt-4 rounded-2xl bg-surface p-3.5">
                <div className="font-display text-sm font-semibold text-foreground">
                  {formatPriceLabel(item)}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  {item.moq && <span>{item.moq}</span>}
                  {item.timeline && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {item.timeline}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                {item.inclusions.slice(0, 3).map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="line-clamp-1">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => onExplore(item)}
                className="flex-1 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Explore Details
              </button>
              <button
                type="button"
                onClick={() => onQuickAdd(item)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-gradient-electric px-3.5 py-2 text-xs font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01]"
              >
                <Plus className="h-3.5 w-3.5" /> Get a Quote
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
