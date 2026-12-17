import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Lightbulb,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users2,
  Heart,
  Globe,
  Zap,
  Target,
  TrendingUp,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FEATURES } from "@/config/features";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — TechKnowHub · Startup & Business Services in Bengaluru" },
      {
        name: "description",
        content:
          "TechKnowHub helps startups and small businesses in Bengaluru launch and scale with fixed-scope services — compliance, branding, web, automation, and fit-outs.",
      },
    ],
  }),
});

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */

const values = [
  {
    icon: Lightbulb,
    title: "Ideas First",
    body: "Every business starts as a spark. We make sure no good idea gets lost for lack of the right people or resources.",
    tint: "bg-pastel-yellow",
    accent: "bg-pastel-coral",
  },
  {
    icon: Users2,
    title: "Community-Driven",
    body: "Our network is built by the people in it — members who show up, collaborate, and hold each other accountable.",
    tint: "bg-pastel-lavender",
    accent: "bg-pastel-mint",
  },
  {
    icon: ShieldCheck,
    title: "Trust by Design",
    body: "Verified member IDs, curated ideas, and vetted partners. We keep the ecosystem high-signal on purpose.",
    tint: "bg-pastel-mint",
    accent: "bg-pastel-yellow",
  },
  {
    icon: MapPin,
    title: "Locally Rooted",
    body: "Bengaluru first. We believe the best startup execution is grounded in local reality — clear scope, reliable timelines, and one accountable team.",
    tint: "bg-pastel-peach",
    accent: "bg-pastel-lavender",
  },
  {
    icon: Rocket,
    title: "Execution Obsessed",
    body: "Inspiration is everywhere. Execution is rare. We exist to close the gap with services, tools, and templates.",
    tint: "bg-pastel-coral",
    accent: "bg-pastel-peach",
  },
  {
    icon: Heart,
    title: "Sustainable by Intent",
    body: "We grow only as fast as trust allows. Quality over quantity, in every member we verify, every service we deliver.",
    tint: "bg-pastel-lavender",
    accent: "bg-pastel-yellow",
  },
];

const milestones = [
  { year: "2022", label: "Founded in Hyderabad", desc: "Started as a WhatsApp community for local founders." },
  { year: "2023", label: "500 Verified Members", desc: "Launched the TechKnowHub Member ID and partner venue check-in." },
  { year: "2024", label: "Ideas Hub Goes Live", desc: "Network feed, co-founder matching, and city-level connections launched." },
  { year: "2025", label: "Marketplace & Services", desc: "Launched the resources marketplace and full Eco Solutions suite." },
  { year: "2026", label: "2,400+ Members", desc: "Expanding across AP & Telangana with 24 partner venues." },
];

const impactStats = [
  { value: "2,400+", label: "Verified Members", icon: Users2, tint: "bg-pastel-lavender" },
  { value: "180+", label: "Ideas Shared", icon: Lightbulb, tint: "bg-pastel-yellow" },
  { value: "1,100+", label: "Connections Made", icon: Globe, tint: "bg-pastel-mint" },
  { value: "24", label: "Partner Venues", icon: MapPin, tint: "bg-pastel-coral" },
  { value: "9,600+", label: "Resources Downloaded", icon: Zap, tint: "bg-pastel-peach" },
  { value: "₹1.4Cr+", label: "Business Transacted", icon: TrendingUp, tint: "bg-pastel-lavender" },
];

const testimonials = [
  {
    quote:
      "TechKnowHub isn't just a platform — it's the connective tissue the Hyderabad startup scene was missing. Offline meets, real people, real deals.",
    name: "Priya Suresh",
    role: "Founder, D2C beauty",
    memberId: "TKH-TG-HYD-00088",
  },
  {
    quote:
      "I found my co-founder and my CA through TechKnowHub in the same week. The member ID makes every interaction feel legitimate.",
    name: "Vikram Iyer",
    role: "Operator, cloud kitchen",
    memberId: "TKH-KA-BLR-00201",
  },
];

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <AboutHero />
        <MissionBlock />
        {FEATURES.network && <ImpactStats />}
        <ValuesGrid />
        {FEATURES.network && <OriginStory />}
        {FEATURES.network && <Timeline />}
        <TeamSection />
        {FEATURES.network && <TestimonialsSection />}
        <AboutCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Hero
───────────────────────────────────────────── */
function AboutHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-14 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 node-mesh opacity-30" />
      <div className="pointer-events-none absolute inset-0 radial-glow opacity-40" />

      <div className="relative mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 label-mono text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Our Story
        </span>

        <h1 className="mt-6 text-display-hero text-foreground">
          The{" "}
          <span className="text-gradient-electric">Powerhouse</span>
          {" "}of Startups
          <br className="hidden sm:block" /> &amp; Businesses.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          TechKnowHub is where ideas meet execution — a Bengaluru-based services partner helping founders,
          operators, and SMBs go from spark to launch with fixed-scope delivery.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3.5 text-[15px] font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.03]"
          >
            Explore Services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3.5 text-[15px] font-semibold backdrop-blur transition-colors hover:bg-surface"
          >
            Talk to us
          </Link>
        </div>
      </div>

      <div className="pointer-events-none mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-3">
        {(FEATURES.network
          ? ["Marketplace", "Ideas Hub", "Eco Solutions", "Tools Directory", "Member ID", "Partner Venues"]
          : ["Launch & Compliance", "Branding & Design", "Web & Digital", "WhatsApp & n8n", "Pitch Decks", "Bengaluru"]
        ).map(
          (chip, i) => {
            const tints = [
              "bg-pastel-lavender",
              "bg-pastel-yellow",
              "bg-pastel-mint",
              "bg-pastel-peach",
              "bg-pastel-coral",
              "bg-pastel-lavender",
            ];
            return (
              <span
                key={chip}
                className={`rounded-full px-4 py-2 text-sm font-semibold shadow-card float-y ${tints[i % tints.length]}`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                {chip}
              </span>
            );
          }
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Mission Block
───────────────────────────────────────────── */
function MissionBlock() {
  return (
    <section className="px-4 py-6 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between overflow-hidden rounded-[32px] bg-pastel-mint p-8 shadow-card sm:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
              <Target className="h-3.5 w-3.5" />
              Our Mission
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Make execution as abundant as inspiration.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] opacity-80 leading-relaxed">
              Great ideas fail not from lack of ambition, but from lack of the right connections,
              tools, and support at the right moment. We built TechKnowHub to close that gap —
              permanently, for every founder and operator in India.
            </p>
          </div>
          <ul className="mt-8 space-y-3">
            {[
              "Connect ideas with the right people",
              "Deliver services that actually ship",
              "Build a city-level trust network",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 opacity-70" />
                <span className="text-[15px] font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between overflow-hidden rounded-[32px] bg-pastel-yellow p-8 shadow-card sm:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
              <Globe className="h-3.5 w-3.5" />
              Our Vision
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              India's most reliable execution partner — starting in Bengaluru.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] opacity-80 leading-relaxed">
              We're launching Eco Solutions in Bengaluru with 27 fixed-scope services across 9 categories.
              Our playbook is simple: earn trust locally through transparent pricing and on-time delivery,
              with one point of accountability.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Bengaluru", "Eco Solutions", "In-house Team", "Verified Partners"].map((city) => (
              <span
                key={city}
                className="rounded-full border border-current/20 bg-background/40 px-3 py-1.5 text-sm font-semibold"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Impact Stats
───────────────────────────────────────────── */
function ImpactStats() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 label-mono text-muted-foreground">
          <TrendingUp className="h-3.5 w-3.5" /> Impact by the numbers
        </span>
        <h2 className="mt-4 text-display-xl text-foreground">
          A growing ecosystem, built on real trust.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">
          Every number here represents a real person, a real idea, or a real transaction — not vanity metrics.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3">
        {impactStats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-3xl border border-border/60 bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.tint}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 font-display text-4xl font-semibold leading-none text-foreground">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Values Grid
───────────────────────────────────────────── */
function ValuesGrid() {
  return (
    <section className="px-4 py-6 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="label-mono text-primary">What we stand for</span>
          <h2 className="mt-2 text-display-xl text-foreground">Six values. One direction.</h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">
            These aren't poster values — they're the decisions we make every day when building the ecosystem.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className={`group relative overflow-hidden rounded-[28px] p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated ${v.tint}`}
              >
                <div
                  className={`absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-50 blur-xl ${v.accent}`}
                />
                <div
                  className={`relative mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl shadow-card ${v.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative font-display text-xl font-semibold leading-tight">{v.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed opacity-80">{v.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Origin Story
───────────────────────────────────────────── */
function OriginStory() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="label-mono text-primary">How it started</span>
          <h2 className="mt-3 text-display-xl text-foreground">
            Born from a WhatsApp group, built into an ecosystem.
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              In 2022, a handful of Hyderabad founders kept bumping into the same problem: everyone had ideas,
              but nobody knew who to call to actually build them. The government schemes were opaque, the agencies
              were overpriced, and the coworking spaces were full of people who never talked to each other.
            </p>
            <p>
              So we started a WhatsApp group. Then a small meetup at a café in Madhapur. Then another. By the end
              of the year, 200 people had connected — and several had co-founded businesses, hired each other, or
              closed their first sale through the network.
            </p>
            <p>
              TechKnowHub grew out of that café culture. The Member ID, the Ideas Hub, the Marketplace, the Eco
              Solutions — all of it is a digital scaffolding over something that was always deeply human: people
              helping each other build.
            </p>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative w-full max-w-sm">
            <div className="rounded-3xl bg-pastel-lavender p-8 shadow-elevated">
              <div className="label-mono opacity-60">Origin · 2022</div>
              <div className="mt-3 font-display text-2xl font-semibold leading-tight">
                "Everyone had ideas, but nobody knew who to call."
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background">
                  T
                </div>
                <div>
                  <div className="text-sm font-semibold">TechKnowHub</div>
                  <div className="label-mono text-[10px] opacity-60">Hyderabad, 2022</div>
                </div>
              </div>
            </div>
            <div className="absolute -left-6 -bottom-4 rotate-[-4deg] rounded-2xl bg-pastel-yellow px-5 py-4 shadow-elevated">
              <div className="label-mono opacity-70">Started with</div>
              <div className="mt-0.5 font-display text-3xl font-semibold leading-none">1</div>
              <div className="text-xs opacity-80">WhatsApp group</div>
            </div>
            <div className="absolute -right-4 top-6 rotate-[4deg] rounded-2xl bg-pastel-mint px-4 py-3 shadow-elevated">
              <div className="label-mono opacity-70">Now</div>
              <div className="mt-0.5 font-display text-2xl font-semibold leading-none">2,400+</div>
              <div className="text-xs opacity-80">verified members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Timeline
───────────────────────────────────────────── */
function Timeline() {
  const tints = [
    "bg-pastel-lavender",
    "bg-pastel-yellow",
    "bg-pastel-mint",
    "bg-pastel-peach",
    "bg-pastel-coral",
  ];
  return (
    <section className="px-4 py-6 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="label-mono text-primary">Journey</span>
          <h2 className="mt-2 text-display-xl text-foreground">Four years, one direction.</h2>
        </div>

        <div className="relative mx-auto mt-14 max-w-6xl">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <ol className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className={`relative rounded-2xl p-5 shadow-card ${tints[i % tints.length]}`}
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                  {m.year.slice(2)}
                </div>
                <div className="label-mono opacity-60 text-[10px]">{m.year}</div>
                <h3 className="mt-1 font-display text-base font-semibold">{m.label}</h3>
                <p className="mt-1.5 text-sm opacity-75">{m.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Team
───────────────────────────────────────────── */
function TeamSection() {
  return (
    <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="label-mono text-primary">The team</span>
          <h2 className="mt-2 text-display-xl text-foreground">
            Builders who've been in the trenches.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">
            We're operators and founders — not just platform builders. We've run the same plays our
            members are running.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="overflow-hidden rounded-[32px] bg-pastel-yellow p-8 shadow-card sm:p-12">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-foreground font-display text-lg font-semibold text-background">
                TKH
              </div>
              <div>
                <div className="font-display text-xl font-semibold">TechKnowHub Core Team</div>
                <div className="mt-0.5 text-sm opacity-70">Founders &amp; Operators · Bengaluru</div>
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed opacity-80">
              A lean, execution-obsessed team based in Bengaluru — founders and operators who got
              tired of watching great ideas stall due to fragmented agencies and unclear scopes. We've run
              businesses, filed GST returns, built products, and structured Eco Solutions so you have one
              accountable partner.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Strategy", "Product", "Community", "Services", "Technology", "Content"].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-current/20 bg-background/30 px-3 py-1 text-sm font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-2xl">
          <div className="rounded-[24px] border border-border/60 bg-card p-6 text-center shadow-card">
            <p className="text-sm text-muted-foreground">
              We're always looking for operators, community managers, and service partners.
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.03]"
            >
              Work with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Testimonials
───────────────────────────────────────────── */
function TestimonialsSection() {
  return (
    <section className="px-4 py-6 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="label-mono text-primary">Member voices</span>
          <h2 className="mt-2 text-display-xl text-foreground">Don't take our word for it.</h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => {
            const tints = ["bg-pastel-lavender", "bg-pastel-mint"];
            return (
              <div
                key={t.name}
                className={`relative flex flex-col justify-between rounded-[28px] p-8 shadow-card ${tints[i % tints.length]}`}
              >
                <Quote className="h-8 w-8 opacity-20" />
                <blockquote className="mt-4 font-display text-xl font-medium leading-snug">
                  "{t.quote}"
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs opacity-60">{t.role}</div>
                  </div>
                  <div className="ml-auto rounded-full border border-current/20 bg-background/30 px-2 py-0.5 font-mono text-[9px] font-semibold">
                    {t.memberId}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Final CTA
───────────────────────────────────────────── */
function AboutCTA() {
  return (
    <section className="px-4 pb-20 pt-12 sm:px-8 lg:px-14">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-pastel-coral p-8 text-center shadow-card sm:p-16">
        <div className="pointer-events-none absolute inset-0 node-mesh opacity-10" />
        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 label-mono">
            Bengaluru Eco Solutions
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">
            Ready to build something together?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] opacity-80">
            Browse 27 fixed-scope services for Bengaluru startups and businesses, or send us a brief
            for a custom quote within 24 hours.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-semibold text-background transition-transform hover:scale-[1.03]"
            >
              Browse Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-6 py-3.5 text-[15px] font-semibold backdrop-blur transition-colors hover:bg-background"
            >
              Talk to the team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
