import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { ArrowRight, Check, ChevronDown, MapPin, ShieldCheck, Sparkles, Users2, Zap } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MemberCard } from "@/components/member-card";
import { useAuth } from "@/lib/auth-context";
import { requestMembershipUpgrade } from "@/lib/supabase/queries";

export const Route = createFileRoute("/membership")({
  beforeLoad: () => {
    if (!FEATURES.membership) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.membership ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Membership — TechKnowHub ID" },
      { name: "description", content: "Your TechKnowHub Member ID unlocks partner venues, the ideas hub, and city-wide presence. Three tiers to fit every founder." },
      { property: "og:title", content: "Membership — TechKnowHub ID" },
      { property: "og:description", content: "One ID. The whole ecosystem. Choose Community, Connect or Powerhouse." },
    ],
  }),
  component: MembershipPage,
});

const tiers = [
  {
    id: "community",
    name: "Community",
    tagline: "Get inside the ecosystem.",
    price: { m: 0, y: 0 },
    priceLabel: "Free",
    color: "from-slate-500 to-slate-700",
    features: [
      "Member ID + digital card",
      "Browse ideas hub",
      "Read-only member directory",
      "Access to free marketplace resources",
    ],
    cta: "Join free",
    highlight: false,
  },
  {
    id: "connect",
    name: "Connect",
    tagline: "Meet your people — online and offline.",
    price: { m: 499, y: 4990 },
    priceLabel: "₹499",
    color: "from-[#2B5CE6] to-[#6B9AFF]",
    features: [
      "Everything in Community",
      "Post ideas & request intros",
      "Full members directory + DMs",
      "Check-in at partner venues, see who's around",
      "20% off all marketplace resources",
    ],
    cta: "Start Connect",
    highlight: true,
  },
  {
    id: "powerhouse",
    name: "Powerhouse",
    tagline: "The full builder toolkit.",
    price: { m: 1499, y: 14990 },
    priceLabel: "₹1,499",
    color: "from-[#1E3FA8] to-[#2B5CE6]",
    features: [
      "Everything in Connect",
      "Priority intros from TechKnowHub team",
      "2 free consultation calls / month (Eco Solutions)",
      "Full marketplace library access",
      "Featured member badge",
    ],
    cta: "Go Powerhouse",
    highlight: false,
  },
];

const faqs = [
  { q: "What is a TechKnowHub Member ID?", a: "A single ID that identifies you across our ecosystem — on the ideas hub, at partner venues and in the directory. It's yours whether you're free or paid." },
  { q: "How do partner venues work?", a: "Show your Member ID at any partner coworking space or café to unlock member perks — day-pass discounts, complimentary drinks and reserved corners. Presence is opt-in and visible only to members." },
  { q: "Can I upgrade or downgrade at any time?", a: "Yes. You can move between tiers monthly. We pro-rate the difference. Downgrades apply from the next cycle." },
  { q: "Is my presence at venues public?", a: "No. Your check-in is only visible to other members in the same city, and only for the duration of your check-in. You can go invisible anytime." },
  { q: "Do you take equity or fees for intros?", a: "Never. Intros between members are always free. Eco Solutions (our services) are paid by usual project fees." },
  { q: "What's the cancellation policy?", a: "Cancel anytime from your dashboard. You keep access until the end of the billing cycle." },
];

function MembershipPage() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState<string | null>("q0");
  const [upgradingTier, setUpgradingTier] = useState<string | null>(null);
  const [upgradeNotice, setUpgradeNotice] = useState<string | null>(null);

  async function handleSelectTier(tierName: "Community" | "Connect" | "Powerhouse", amount: number) {
    if (!user) {
      navigate({ to: "/signup" });
      return;
    }
    setUpgradingTier(tierName);
    setUpgradeNotice(null);
    try {
      await requestMembershipUpgrade({
        userId: user.id,
        requestedTier: tierName,
        billingCycle: yearly ? "yearly" : "monthly",
        amount,
      });
      setUpgradeNotice(
        amount === 0
          ? `Community tier is active on your account.`
          : `Upgrade request for ${tierName} (₹${amount.toLocaleString("en-IN")}/${yearly ? "yr" : "mo"}) recorded! View status in your Dashboard.`,
      );
    } finally {
      setUpgradingTier(null);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-surface">
          <div className="pointer-events-none absolute inset-0 node-mesh opacity-50" />
          <div className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] radial-glow" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Membership · TechKnowHub ID
              </span>
              <h1 className="mt-6 font-display font-semibold tracking-tight text-foreground [font-size:clamp(2rem,4vw+1rem,3.25rem)] leading-[1.05]">
                One ID.{" "}
                <span className="text-gradient-electric">The whole ecosystem.</span>
              </h1>
              <p className="mt-5 max-w-lg text-[15px] text-muted-foreground sm:text-base">
                Get your Member ID and digital card. Post ideas, meet founders in your city, and check
                in at partner coworking spaces and cafés with member perks.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#tiers" className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft">
                  See plans <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/venues" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  <MapPin className="h-4 w-4" /> Browse venues
                </Link>
              </div>
              <ul className="mt-8 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {["Digital + physical card", "Presence at 24 partner venues", "City-wide member directory", "Cancel anytime"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {t}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-electric opacity-20 blur-3xl" />
                <MemberCard
                  tilt
                  className="float-y"
                  name={profile?.full_name || "Aditi Rao"}
                  role={profile?.role || "Founder · Kirana SaaS"}
                  memberId={profile?.member_id || "TKH-KA-BLR-00127"}
                  city={profile?.city || "Bengaluru"}
                  tier={(profile?.tier as "Community" | "Connect" | "Powerhouse") || "Powerhouse"}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tiers */}
        <section id="tiers" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <span className="label-mono text-primary">Choose your tier</span>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw+1rem,2.5rem)] font-semibold text-foreground">Plans that grow with you.</h2>
            <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1">
              <button
                onClick={() => setYearly(false)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${!yearly ? "bg-gradient-electric text-white shadow-glow-soft" : "text-muted-foreground"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${yearly ? "bg-gradient-electric text-white shadow-glow-soft" : "text-muted-foreground"}`}
              >
                Yearly <span className="ml-1 text-[10px] opacity-80">save 17%</span>
              </button>
            </div>
          </div>

          {upgradeNotice && (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4 text-center text-sm text-foreground">
              {upgradeNotice}{" "}
              <Link to="/dashboard" className="font-semibold text-primary underline">
                Open Dashboard
              </Link>
            </div>
          )}

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => {
              const price = yearly ? t.price.y : t.price.m;
              const isCurrent = profile?.tier === t.name;
              return (
                <div
                  key={t.id}
                  className={`relative flex flex-col rounded-2xl border p-7 shadow-card ${t.highlight ? "border-primary/60 bg-card shadow-glow-soft ring-1 ring-primary/30" : "border-border bg-card"}`}
                >
                  {t.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-electric px-3 py-1 label-mono text-white shadow-glow-soft">
                      Most popular
                    </span>
                  )}
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${t.color} text-white`}>
                    {t.id === "powerhouse" ? <Zap className="h-5 w-5" /> : t.id === "connect" ? <Users2 className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{t.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-semibold text-foreground">
                      {price === 0 ? "Free" : `₹${price.toLocaleString("en-IN")}`}
                    </span>
                    {price > 0 && (
                      <span className="text-sm text-muted-foreground">/{yearly ? "yr" : "mo"}</span>
                    )}
                  </div>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-foreground/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    disabled={upgradingTier === t.name || isCurrent}
                    onClick={() => handleSelectTier(t.name as "Community" | "Connect" | "Powerhouse", price)}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60 ${t.highlight ? "bg-gradient-electric text-white shadow-glow-soft" : "border border-border bg-background text-foreground hover:bg-accent"}`}
                  >
                    {isCurrent ? "Current plan" : upgradingTier === t.name ? "Submitting..." : t.cta}{" "}
                    {!isCurrent && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Perks band */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { icon: MapPin, title: "24 partner venues", desc: "Show your ID for member perks at coworking spaces and cafés in 4 cities." },
                { icon: Users2, title: "2,400+ members", desc: "Founders, operators, investors, engineers and designers — verified by ID." },
                { icon: ShieldCheck, title: "Verified & private", desc: "Every profile is verified. Presence is opt-in, DMs are private." },
              ].map((p) => (
                <div key={p.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compare table */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="label-mono text-primary">Compare</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">What's included</h2>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
              <thead>
                <tr className="text-left">
                  <th className="border-b border-border py-4 pr-4 font-medium text-muted-foreground">Feature</th>
                  {tiers.map((t) => (
                    <th key={t.id} className="border-b border-border py-4 pr-4 text-center font-display font-semibold text-foreground">{t.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Member ID + digital card", true, true, true],
                  ["Browse ideas hub", true, true, true],
                  ["Post ideas + intros", false, true, true],
                  ["Members directory + DMs", "Read-only", true, true],
                  ["Venue check-in & presence", false, true, true],
                  ["Marketplace discount", "Free items", "20% off", "Full access"],
                  ["Priority intros (TKH team)", false, false, true],
                  ["Consultation calls / month", "—", "—", "2 calls"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-accent/50">
                    <td className="border-b border-border py-3.5 pr-4 text-foreground/90">{row[0] as string}</td>
                    {(row.slice(1) as (boolean | string)[]).map((v, idx) => (
                      <td key={idx} className="border-b border-border py-3.5 pr-4 text-center">
                        {typeof v === "boolean" ? (
                          v ? <Check className="mx-auto h-4 w-4 text-primary" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          <span className="text-foreground/90">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="label-mono text-primary">FAQ</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">Common questions</h2>
            </div>
            <div className="mt-10 space-y-3">
              {faqs.map((f, i) => {
                const id = `q${i}`;
                const isOpen = open === id;
                return (
                  <div key={id} className="rounded-xl border border-border bg-card">
                    <button
                      onClick={() => setOpen(isOpen ? null : id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-foreground">{f.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border px-5 pb-5 pt-4 text-sm text-muted-foreground">{f.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-electric-deep p-10 text-center text-white shadow-glow lg:p-16">
            <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)", backgroundSize: "26px 26px" }} />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.6rem,3vw+1rem,2.5rem)] font-semibold leading-tight">
                Ready to plug into the ecosystem?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/85">Join today, get your Member ID in under 2 minutes.</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg hover:scale-[1.02] transition-transform">
                  Get my Member ID <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/network" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 backdrop-blur">
                  Peek at the network
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
