import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  Flame,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users2,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MemberCard } from "@/components/member-card";
import { pillars } from "@/data/pillars";
import {
  ecosystemSteps,
  featuredIdeas,
  featuredTools,
  heroTrust,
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
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <PillarsGrid />
        <MembershipBand />
        <HowItWorks />
        <LiveFromNetwork />
        <PopularResources />
        <ServicesStrip />
        <ToolsStrip />
        <StatsBand />
        <Testimonials />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------- Sections ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] radial-glow" />
      <div className="pointer-events-none absolute -right-40 -top-24 h-[420px] w-[420px] radial-glow" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
            <Sparkles className="h-3.5 w-3.5" /> The Powerhouse of Startups and Businesses
          </span>

          <h1 className="mt-6 font-display font-semibold tracking-tight text-foreground [font-size:clamp(2rem,5vw+1rem,3.5rem)] leading-[1.05]">
            One ecosystem.{" "}
            <span className="text-gradient-electric">Everything you need</span>{" "}
            to go from idea to execution.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Share ideas, meet your people — online and at partner spaces across your city — and get the
            services, templates and tools to build.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-electric px-6 py-3.5 text-[15px] font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
            >
              Join the Ecosystem
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/network"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Explore the Platform
            </Link>
          </div>

          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {heroTrust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating badges band */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 md:grid-cols-4">
          {[
            { k: "Ideas hub", v: "180+ live" },
            { k: "Partner venues", v: "24 across 4 cities" },
            { k: "Services", v: "27 across 9 categories" },
            { k: "Member IDs issued", v: "2,400+" },
          ].map((b) => (
            <div key={b.k} className="rounded-xl border border-border bg-background/60 p-4 backdrop-blur">
              <div className="label-mono text-muted-foreground">{b.k}</div>
              <div className="mt-1 font-display text-base font-semibold text-foreground">{b.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeader
        eyebrow="Four pillars, one ecosystem"
        title="Everything a founder needs — in one place."
        sub="Balanced by design. Sustainable by intent. Connected by your Member ID."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <Link
              key={p.href}
              to={p.href}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-electric opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-15" />
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <div className="mt-6 label-mono text-primary">{p.eyebrow}</div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{p.tagline}</p>
              <ul className="mt-5 space-y-2 text-sm text-foreground/85">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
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
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="order-2 lg:order-1">
          <span className="label-mono text-primary">Membership · TechKnowHub ID</span>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw+1rem,2.75rem)] font-semibold leading-tight text-foreground">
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
              className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft"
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
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeader
        eyebrow="How the ecosystem works"
        title="Five connected steps — from spark to launch."
      />
      <div className="relative mt-14">
        <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {ecosystemSteps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-electric font-mono text-xs font-semibold text-white shadow-glow-soft">
                {s.n}
              </div>
              <h3 className="font-display text-base font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LiveFromNetwork() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 label-mono text-growth">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-growth pulse-dot" />
                <span className="relative rounded-full bg-growth h-2 w-2" />
              </span>
              Live from the network
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.5vw+1rem,2.25rem)] font-semibold text-foreground">
              Ideas being built right now.
            </h2>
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
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft"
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
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label-mono text-primary">Marketplace</span>
          <h2 className="mt-2 font-display text-[clamp(1.6rem,2.5vw+1rem,2.25rem)] font-semibold text-foreground">
            Popular resources this week.
          </h2>
        </div>
        <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          Browse marketplace <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {popularResources.map((p) => (
          <Link
            key={p.slug}
            to="/marketplace"
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-electric-deep">
              <div className="absolute inset-0 opacity-40" style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
                backgroundSize: "16px 16px",
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-xl font-semibold uppercase tracking-wider text-white/85">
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
              <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 label-mono text-white backdrop-blur">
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
        ))}
      </div>
    </section>
  );
}

function ServicesStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:items-center">
          <div>
            <span className="label-mono text-primary">Eco Solutions</span>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.5vw+1rem,2.25rem)] font-semibold text-foreground">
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
      </div>
    </section>
  );
}

function ToolsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label-mono text-primary">Tools directory</span>
          <h2 className="mt-2 font-display text-[clamp(1.6rem,2.5vw+1rem,2.25rem)] font-semibold text-foreground">
            The stack we actually recommend.
          </h2>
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
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-soft"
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
    </section>
  );
}

function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.14_0.03_265)] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-50" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.09) 1px, transparent 0)",
        backgroundSize: "24px 24px",
      }} />
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary-soft opacity-20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="label-mono text-[oklch(0.78_0.13_262)]">Ecosystem in numbers</span>
          <h2 className="mt-2 font-display text-[clamp(1.6rem,2.5vw+1rem,2.25rem)] font-semibold">
            Built with the community, growing every week.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-gradient-electric font-display text-[clamp(1.8rem,2vw+1rem,2.75rem)] font-semibold">
                {s.value}
              </div>
              <div className="mt-1 label-mono text-[oklch(0.78_0.06_262)]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeader eyebrow="Members" title="Real founders. Real connections." />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.memberId}
            className="relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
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
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 radial-glow" />
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <span className="label-mono text-primary">Ready when you are</span>
        <h2 className="mt-3 font-display text-[clamp(2rem,4vw+1rem,3rem)] font-semibold leading-[1.1] text-foreground">
          Have an idea? <span className="text-gradient-electric">Or looking for one?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] text-muted-foreground">
          Post your idea to the network, or book a free consultation. We connect the dots — from spark to
          launch, across your city.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/network"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3.5 text-[15px] font-semibold text-white shadow-glow"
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
      <h2 className="mt-2 font-display text-[clamp(1.7rem,2.8vw+1rem,2.5rem)] font-semibold leading-tight text-foreground">
        {title}
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">{sub}</p>}
    </div>
  );
}
