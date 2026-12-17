import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Handshake,
  Megaphone,
  Palette,
  Printer,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Video,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnimatedHero } from "@/components/animated-hero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services, type Service, type ServiceCategory } from "@/data/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechKnowHub — Startup & Business Services in Bengaluru" },
      {
        name: "description",
        content:
          "Launch and run your startup or business in Bengaluru with 27 fixed-scope services — compliance, legal, branding, web, automation, pitch decks, and fit-outs.",
      },
      { property: "og:title", content: "TechKnowHub — Startup & Business Services in Bengaluru" },
      {
        property: "og:description",
        content:
          "Trusted execution for Bengaluru founders and SMBs. In-house team and verified partners under one accountable roof.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomepageOne,
});

const categoryDetails: {
  category: ServiceCategory;
  icon: LucideIcon;
  tint: string;
  desc: string;
}[] = [
  {
    category: "Launch & Compliance",
    icon: Rocket,
    tint: "bg-pastel-lavender",
    desc: "Company incorporation, GST setup, and DPIIT recognition.",
  },
  {
    category: "Legal & Documentation",
    icon: Scale,
    tint: "bg-pastel-peach",
    desc: "Founders' agreements, trademark filings, and legal retainers.",
  },
  {
    category: "Branding & Design",
    icon: Palette,
    tint: "bg-pastel-coral",
    desc: "Logo kits, full brand identity systems, and packaging design.",
  },
  {
    category: "Website & Digital Presence",
    icon: Zap,
    tint: "bg-pastel-mint",
    desc: "7-day landing pages, business websites, and D2C storefronts.",
  },
  {
    category: "Marketing & Growth",
    icon: Megaphone,
    tint: "bg-pastel-yellow",
    desc: "Social packs, performance ads, and SEO foundations.",
  },
  {
    category: "Automation & CRM",
    icon: Workflow,
    tint: "bg-pastel-lavender",
    desc: "WhatsApp Business API, n8n workflows, and CRM migrations.",
  },
  {
    category: "Content & Creative",
    icon: Video,
    tint: "bg-pastel-coral",
    desc: "Investor pitch decks, product shoots, and short-form video.",
  },
  {
    category: "Printing & Packaging",
    icon: Printer,
    tint: "bg-pastel-peach",
    desc: "Business stationery, packaging runs, and expo collateral.",
  },
  {
    category: "Interiors & Fit-outs",
    icon: Building2,
    tint: "bg-pastel-mint",
    desc: "Office space planning, retail fit-outs, and creator studios.",
  },
];

const popularSlugs = [
  "logo-brand-kit",
  "landing-page-7-days",
  "whatsapp-automation",
  "pitch-deck-design",
];

const steps = [
  {
    n: "01",
    title: "Choose a service",
    desc: "Pick from 27 fixed-scope services across compliance, brand, web, automation, and operations.",
    tint: "bg-pastel-lavender",
  },
  {
    n: "02",
    title: "Share your brief",
    desc: "Tell us your Bengaluru startup goals, preferred timeline, and approximate budget in 2 minutes.",
    tint: "bg-pastel-yellow",
  },
  {
    n: "03",
    title: "Get a scoped quote",
    desc: "Receive a clear deliverable checklist, timeline, and transparent GST-compliant quote within 24 hours.",
    tint: "bg-pastel-mint",
  },
  {
    n: "04",
    title: "Track delivery",
    desc: "Follow progress, message our team, and review milestones directly from your TechKnowHub dashboard.",
    tint: "bg-pastel-peach",
  },
];

const faqs = [
  {
    q: "How does pricing work? Are there hidden fees?",
    a: "Every service lists a transparent starting price and unit (one-time, monthly, per day, or onwards) along with clear deliverables. Once you share your brief, we confirm a fixed scoped quote before any work begins — no surprise line items.",
  },
  {
    q: "Do you provide GST invoices for businesses?",
    a: "Yes. All TechKnowHub Eco Solutions engagements include proper GST-compliant tax invoices for your startup or company's accounting and input tax credit.",
  },
  {
    q: "What are typical delivery timelines?",
    a: "Most starter deliverables — like a Landing Page in 7 Days, Founders' Agreement, or Investor Pitch Deck — ship in 5 to 10 business days. Larger builds like full websites or fit-outs include milestone schedules upfront.",
  },
  {
    q: "How many revision rounds are included?",
    a: "Design, web, and content packages include 1 to 2 structured revision rounds as listed on each service page. We align on direction early so revisions stay fast and focused.",
  },
  {
    q: "Who actually delivers the work — in-house or partners?",
    a: "Core digital, brand, web, and automation work is delivered by our In-house Team. Specialized work like incorporation, trademarks, printing, and interiors is delivered by vetted Verified Partners in Bengaluru — with TechKnowHub as your single point of accountability.",
  },
  {
    q: "What is your refund and cancellation policy?",
    a: "If a project cannot be scoped to your satisfaction before kickoff, there is zero commitment. Once active delivery begins, milestones and refund terms follow our published Refund Policy and Service Terms.",
  },
];

function priceSuffix(s: Service) {
  if (s.priceUnit === "one-time") return "one-time";
  if (s.priceUnit === "onwards") return "onwards";
  return s.priceUnit;
}

function HomepageOne() {
  const popularServices = popularSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main>
        {/* a) Hero — preserved from current homepage */}
        <AnimatedHero />

        {/* b) Category Grid — 9 service categories */}
        <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="label-mono text-primary">Eco Solutions · Bengaluru</span>
            <h2 className="mt-3 text-display-xl text-foreground">
              Everything you need to launch and run
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground">
              27 fixed-scope services across 9 categories — built for Bengaluru founders, SMBs, and growing teams.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryDetails.map((item) => {
              const Icon = item.icon;
              const count = services.filter((s) => s.category === item.category).length;
              return (
                <Link
                  key={item.category}
                  to="/services"
                  search={{ category: item.category } as never}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-card ${item.tint}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                        {count} services
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground group-hover:text-primary">
                      {item.category}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    Explore category <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* c) Popular Services */}
        <section className="bg-surface/60 px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label-mono text-primary">Most Requested</span>
                <h2 className="mt-2 text-display-xl text-foreground">Popular services for founders</h2>
                <p className="mt-2 max-w-xl text-[15px] text-muted-foreground">
                  Fast-turnaround packages with clear deliverables and upfront pricing.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                View all 27 services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {popularServices.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="label-mono text-muted-foreground">{s.category}</span>
                      <span className="rounded-full bg-coral px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-coral-foreground">
                        Popular
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-foreground group-hover:text-primary">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-border pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl font-semibold text-foreground">
                        ₹{s.price.toLocaleString("en-IN")}
                        <span className="ml-1 text-xs font-normal text-muted-foreground">
                          {priceSuffix(s)}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" /> {s.timeline}
                      </span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      See deliverables <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* d) How It Works */}
        <section id="how-it-works" className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="label-mono text-primary">How it works</span>
            <h2 className="mt-3 text-display-xl text-foreground">From brief to launch in 4 steps</h2>
            <p className="mt-3 text-[15px] text-muted-foreground">
              No endless agency calls or opaque retainers — just a clear scope, timeline, and single point of contact.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card"
              >
                <div>
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl font-mono text-xs font-bold ${step.tint}`}>
                    {step.n}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* e) In-house Team vs Verified Partners */}
        <section className="px-4 py-12 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-border bg-card p-8 shadow-card sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <span className="label-mono text-primary">Delivery Model</span>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                  In-house team &amp; Verified Partners — one point of accountability.
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground">
                  Whether our internal specialists build your product or a vetted Bengaluru partner handles compliance,
                  printing, or fit-outs, <strong className="font-semibold text-foreground">TechKnowHub owns the outcome</strong> from brief to handover.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
                  >
                    Request a service <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/guidebook"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
                  >
                    <Sparkles className="h-4 w-4 text-primary" /> Free Investor Guidebook
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-pastel-lavender p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-background/80 shadow-card">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">In-house Team</h3>
                  <p className="mt-1.5 text-sm opacity-80">
                    Direct execution for branding, landing pages, pitch decks, CRM, and n8n/WhatsApp automation.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Rapid 7–14 day sprints</li>
                    <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Direct dashboard updates</li>
                  </ul>
                </div>

                <div className="rounded-3xl bg-pastel-mint p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-background/80 shadow-card">
                    <Handshake className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">Verified Partners</h3>
                  <p className="mt-1.5 text-sm opacity-80">
                    Pre-vetted Bengaluru CAs, lawyers, printers, studios, and interior contractors managed by us.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Fixed-scope pricing</li>
                    <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> TechKnowHub quality sign-off</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* f) FAQ + Final CTA */}
        <section className="px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="label-mono text-primary">FAQ</span>
              <h2 className="mt-3 text-display-xl text-foreground">Common questions about our services</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Pricing, GST invoicing, timelines, revisions, partners, and refunds — answered upfront.
              </p>
            </div>

            <Accordion type="single" collapsible className="mt-10 rounded-3xl border border-border bg-card px-6 py-2 shadow-card">
              {faqs.map((item, idx) => (
                <AccordionItem key={item.q} value={`faq-${idx}`} className={idx === faqs.length - 1 ? "border-b-0" : ""}>
                  <AccordionTrigger className="py-5 font-display text-base font-semibold text-foreground hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mx-auto mt-16 max-w-5xl rounded-[32px] bg-gradient-electric p-8 text-center text-white shadow-glow sm:p-14">
            <span className="label-mono text-white/80">Ready to build in Bengaluru?</span>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Tell us what your startup needs next.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
              Pick a fixed-scope service or send us a quick brief — we will reply within 24 hours with a clear plan and quote.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-transform hover:scale-[1.02]"
              >
                Browse all services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
