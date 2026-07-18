import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Lightbulb,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users2,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MemberCard } from "@/components/member-card";
import { pillars } from "@/data/pillars";
import {
  ecosystemSteps,
  featuredIdeas,
  featuredTools,
  popularResources,
  serviceCategoriesStrip,
  stats,
  testimonials,
} from "@/data/home";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-pastel-page text-foreground">
      <SiteHeader />
      {/* White rounded "canvas" holds the main content — reference style */}
      <main className="px-2 pb-6 sm:px-4 sm:pb-8">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-pastel-canvas shadow-elevated sm:rounded-[36px]">
          <Hero />
          <LogoStrip />
          <PillarsGrid />
          <MembershipBand />
          <HowItWorks />
          <LiveFromNetwork />
          <PopularResources />
          <ServicesStrip />
          <ToolsStrip />
          <FinalCTA />
        </div>

        {/* Benchmark stats + testimonials sit on the lavender page, like the reference right column */}
        <div className="mx-auto mt-6 max-w-[1400px] sm:mt-8">
          <StatsBand />
          <Testimonials />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------- Sections ---------- */

function Hero() {
  return (
    <section className="relative px-4 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-14 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
          <Sparkles className="h-3.5 w-3.5" /> The Powerhouse of Startups & Businesses
        </span>

        <h1 className="mt-6 text-display-hero text-foreground">
          Meet the ecosystem where{" "}
          <span className="text-gradient-electric">ideas become companies.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Share ideas, meet your people at partner cafés and coworking spaces across your city, and get
          the services, templates and tools to build — 3× faster than going it alone.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/signup"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-semibold text-background transition-transform hover:scale-[1.02]"
          >
            Get Started — For Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/network"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Explore the Platform
          </Link>
        </div>
      </div>

      {/* Playful mockup with floating pastel accent cards, mirroring the reference layout */}
      <div className="relative mx-auto mt-14 max-w-5xl">
        {/* Floating cards — left top */}
        <div className="pointer-events-none absolute -left-2 top-4 z-20 hidden w-56 rotate-[-4deg] rounded-2xl bg-pastel-yellow p-5 shadow-elevated md:block">
          <Clock className="h-5 w-5" />
          <div className="mt-6 font-display text-3xl font-semibold leading-none">3× faster</div>
          <div className="mt-1.5 text-xs opacity-80">Idea to first customer</div>
        </div>

        {/* Floating card — bottom-left product-style */}
        <div className="pointer-events-none absolute -left-4 bottom-8 z-20 hidden w-52 rotate-[3deg] rounded-2xl bg-background p-3 shadow-elevated lg:block">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-electric" />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold text-foreground">Share your idea</div>
              <div className="text-[11px] text-muted-foreground">as a member post</div>
            </div>
          </div>
          <button className="mt-3 w-full rounded-full bg-foreground py-1.5 text-[11px] font-semibold text-background">
            Post idea
          </button>
        </div>

        {/* Floating card — right coral globe */}
        <div className="pointer-events-none absolute -right-2 bottom-16 z-20 hidden w-56 rotate-[4deg] rounded-2xl bg-pastel-coral p-5 shadow-elevated md:block">
          <Globe className="h-5 w-5" />
          <div className="mt-6 font-display text-3xl font-semibold leading-none">2,400+</div>
          <div className="mt-1.5 text-xs opacity-80">Members across 4 cities</div>
        </div>

        {/* Center "phone" — a soft framed panel with a mini member card */}
        <div className="relative z-10 mx-auto flex max-w-md justify-center">
          <div className="pointer-events-none absolute inset-x-0 top-8 -z-10 mx-auto h-72 w-72 rounded-full bg-gradient-electric opacity-25 blur-3xl" />
          <div className="w-[280px] rounded-[36px] border-[10px] border-foreground bg-gradient-electric-deep p-4 shadow-elevated">
            <div className="mx-auto mt-1 h-5 w-24 rounded-b-2xl bg-foreground" />
            <div className="mt-6 space-y-4 text-white">
              <div className="label-mono text-white/70">TechKnowHub · Member</div>
              <div className="font-display text-lg font-semibold leading-snug">
                Your city.<br />Your ecosystem.<br />Your ID.
              </div>
              <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
                <div className="label-mono text-white/70">Member ID</div>
                <div className="mt-1 font-mono text-sm tracking-widest">TKH-TG-HYD-00127</div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-center text-[11px]">
                  Check in
                </div>
                <div className="flex-1 rounded-xl bg-white text-foreground px-2.5 py-1.5 text-center text-[11px] font-semibold">
                  Meet nearby
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const items = ["T-Hub", "IIT-H", "IIM-B", "Nasscom", "Zoho", "Razorpay", "TiE"];
  return (
    <section className="border-y border-border/60 bg-background px-4 py-8 sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-muted-foreground/70">
        {items.map((n) => (
          <span key={n} className="font-display text-lg font-semibold tracking-tight">
            {n}
          </span>
        ))}
      </div>
    </section>
  );
}

function PillarsGrid() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <SectionHeader
        eyebrow="Four pillars, one ecosystem"
        title="A platform designed for growth."
        sub="Balanced by design. Sustainable by intent. Connected by your Member ID."
      />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-2">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          const tint = ["bg-pastel-lavender", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-peach"][i % 4];
          return (
            <Link
              key={p.href}
              to={p.href}
              className={`group relative overflow-hidden rounded-3xl border border-border/50 p-7 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated ${tint}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background/70 text-foreground ring-1 ring-border/50">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-5 w-5 opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </div>
              <div className="mt-6 label-mono opacity-70">{p.eyebrow}</div>
              <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] opacity-80">{p.tagline}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 opacity-70" /> {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                Explore <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function MembershipBand() {
  return (
    <section className="relative overflow-hidden bg-surface px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="label-mono text-primary">Membership · TechKnowHub ID</span>
          <h2 className="mt-3 text-display-xl text-foreground">
            Your TechKnowHub ID —<br />
            <span className="text-gradient-electric">the network in your pocket.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15px] text-muted-foreground">
            A single ID that works online and offline. Post ideas, connect with members in your city, and
            check in at partner coworking spaces and cafés with member perks.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Access partner coworking spaces & cafés",
              "See members checked in nearby (opt-in)",
              "Request meetups right where you already are",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-[15px] text-foreground/90">{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
            >
              View Memberships <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/venues"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent"
            >
              <MapPin className="h-4 w-4" /> Browse partner venues
            </Link>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-electric opacity-20 blur-3xl" />
            <MemberCard tilt className="float-y" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <SectionHeader
        eyebrow="How the ecosystem works"
        title="Five connected steps — from spark to launch."
      />
      <div className="relative mx-auto mt-14 max-w-6xl">
        <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {ecosystemSteps.map((s, i) => {
            const tint = ["bg-pastel-lavender", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-peach", "bg-pastel-coral"][i % 5];
            return (
              <li key={s.n} className={`relative rounded-2xl p-5 shadow-card ${tint}`}>
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                  {s.n}
                </div>
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm opacity-80">{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function LiveFromNetwork() {
  return (
    <section className="border-y border-border bg-surface px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 label-mono text-growth">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-growth pulse-dot" />
                <span className="relative h-2 w-2 rounded-full bg-growth" />
              </span>
              Live from the network
            </span>
            <h2 className="mt-2 text-display-xl text-foreground">Ideas being built right now.</h2>
          </div>
          <Link to="/network" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            Browse all ideas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredIdeas.map((i) => (
            <Link
              key={i.slug}
              to="/network"
              className="group flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
            >
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 label-mono ${
                  i.type === "proven-concept"
                    ? "bg-growth/15 text-growth"
                    : i.type === "startup"
                    ? "bg-primary/15 text-primary"
                    : "bg-accent text-accent-foreground"
                }`}>
                  {i.type.replace("-", " ")}
                </span>
                {i.hot && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-coral/15 px-2.5 py-1 label-mono text-coral">
                    <Flame className="h-3 w-3" /> Hot
                  </span>
                )}
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" /> {i.city}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
                {i.title}
              </h3>
              {i.summary && <p className="mt-2 text-sm text-muted-foreground">{i.summary}</p>}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {i.lookingFor.map((tag) => (
                  <span key={tag} className="rounded-full bg-growth/10 px-2.5 py-1 text-[11px] font-medium text-growth">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
                <div>
                  <div className="text-muted-foreground">Posted by</div>
                  <div className="mt-0.5 font-medium text-foreground">{i.postedBy.name}</div>
                  <div className="font-mono text-[11px] tracking-widest text-muted-foreground">{i.postedBy.memberId}</div>
                </div>
                <div className="flex items-center gap-1.5 text-growth">
                  <Users2 className="h-4 w-4" /> {i.interested} interested
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularResources() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-mono text-primary">Marketplace</span>
            <h2 className="mt-2 text-display-xl text-foreground">Popular resources this week.</h2>
          </div>
          <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            Browse marketplace <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {popularResources.map((p, idx) => {
            const tint = ["bg-pastel-lavender", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-peach", "bg-pastel-coral"][idx % 5];
            return (
              <Link
                key={p.slug}
                to="/marketplace"
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className={`relative aspect-[4/3] w-full overflow-hidden ${tint}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-xl font-semibold uppercase tracking-wider opacity-70">
                      {p.category.split(" ")[0]}
                    </span>
                  </div>
                  {p.badge && (
                    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 label-mono ${
                      p.badge === "FREE" ? "bg-growth text-growth-foreground" : "bg-coral text-coral-foreground"
                    }`}>
                      {p.badge}
                    </span>
                  )}
                  <span className="absolute right-3 top-3 rounded-full bg-foreground/80 px-2 py-1 label-mono text-background backdrop-blur">
                    {p.license}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="label-mono text-muted-foreground">{p.category}</div>
                  <h3 className="mt-1.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-foreground">
                    {p.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-foreground">
                      {p.price === 0 ? "Free" : `₹${p.price}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                      <Download className="h-3.5 w-3.5" /> Get
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServicesStrip() {
  return (
    <section className="border-y border-border bg-surface px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_2fr] lg:items-center">
        <div>
          <span className="label-mono text-primary">Eco Solutions</span>
          <h2 className="mt-2 text-display-xl text-foreground">
            End-to-end services, one accountable partner.
          </h2>
          <p className="mt-4 text-[15px] text-muted-foreground">
            Delivered by our in-house team or vetted partners — from launch and legal to printing,
            packaging and interiors. You get one point of contact: TechKnowHub.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
            <ShieldCheck className="h-4 w-4" /> Single point of accountability
          </div>
          <div className="mt-6">
            <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              See all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {serviceCategoriesStrip.map((c) => (
            <Link
              key={c}
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              {c}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolsStrip() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-mono text-primary">Tools directory</span>
            <h2 className="mt-2 text-display-xl text-foreground">The stack we actually recommend.</h2>
          </div>
          <Link to="/tools" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            Browse all tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((t) => (
            <Link
              key={t.slug}
              to="/tools"
              className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-electric font-display text-lg font-semibold text-white shadow-glow-soft">
                {t.name.slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold text-foreground">{t.name}</h3>
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
                    {t.pricing}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {t.category} · Best for {t.best}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  // Reference-inspired "Achieving Superior Industry Benchmarks" section — sits on lavender page bg.
  const icons = [Users2, Lightbulb, Zap, MapPin, Download];
  const tints = ["bg-pastel-lavender", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-coral", "bg-pastel-peach"];
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1 label-mono text-background">
          <TrendingUp className="h-3.5 w-3.5" /> Proven Stats
        </span>
        <h2 className="mt-4 text-display-xl text-foreground">
          Achieving superior <span className="text-gradient-electric">ecosystem benchmarks.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">
          Built with the community, growing every week across four cities.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.label} className={`rounded-3xl p-5 shadow-card ${tints[i]}`}>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-background/70 ring-1 ring-border/50">
                <Icon className="h-4 w-4" />
              </div>
              <div className="mt-6 font-display text-3xl font-semibold leading-none sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs opacity-80">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="px-4 pb-20 pt-4 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1 label-mono text-background">
          Our Members
        </span>
        <h2 className="mt-4 text-display-xl text-foreground">The results speak for themselves.</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.memberId}
            className="relative flex flex-col rounded-3xl bg-pastel-canvas p-6 shadow-card"
          >
            <Quote className="h-6 w-6 text-primary/40" />
            <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground">
              "{t.quote}"
            </blockquote>
            <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-electric font-display text-sm font-semibold text-white">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground">{t.memberId}</div>
              </div>
              <div className="ml-auto flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-surface px-4 py-24 text-center sm:px-8 lg:px-14">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 radial-glow" />
      <div className="relative mx-auto max-w-3xl">
        <span className="label-mono text-primary">Ready when you are</span>
        <h2 className="mt-3 text-display-xl text-foreground">
          Have an idea? <span className="text-gradient-electric">Or looking for one?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] text-muted-foreground">
          Post your idea to the network, or book a free consultation. We connect the dots — from spark to
          launch, across your city.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/network"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-semibold text-background"
          >
            Post Your Idea <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground hover:bg-accent"
          >
            Get a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="label-mono text-primary">{eyebrow}</span>
      <h2 className="mt-2 text-display-xl text-foreground">{title}</h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">{sub}</p>}
    </div>
  );
}
