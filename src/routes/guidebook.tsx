import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FEATURES } from "@/config/features";
import { useAuth } from "@/lib/auth-context";
import { submitContactForm } from "@/lib/supabase/queries";

export const Route = createFileRoute("/guidebook")({
  beforeLoad: () => {
    if (!FEATURES.guidebook) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      { title: "Free Bengaluru Startup & Investor's Guidebook | TechKnowHub" },
      {
        name: "description",
        content:
          "Subscribe to the TechKnowHub newsletter and get our free Bengaluru Startup & Investor's Guidebook — fundraising checklists, compliance timelines, and launch playbooks.",
      },
      { property: "og:title", content: "Free Bengaluru Startup & Investor's Guidebook | TechKnowHub" },
      {
        property: "og:description",
        content:
          "Practical fundraising, compliance, and GTM playbooks for Bengaluru startups and businesses.",
      },
    ],
  }),
  component: GuidebookPage,
});

const guidebookSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  company: z.string().trim().optional(),
  city: z.string().trim().min(2, "Please enter your city"),
});

const highlights = [
  "Bengaluru angel & pre-seed investor readiness checklist",
  "Company incorporation, DPIIT & GST compliance timeline",
  "12-slide investor pitch deck structure that gets meetings",
  "Practical cost & timeline benchmarks for web, brand & automation",
];

function GuidebookPage() {
  const { user, profile } = useAuth();
  const [name, setName] = useState(profile?.full_name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState(
    profile?.city && profile.city.toLowerCase() !== "hyderabad" ? profile.city : "Bengaluru",
  );
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrors({});
    setSubmitError(null);

    const parsed = guidebookSchema.safeParse({ name, email, company, city });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setSubmitting(true);
    try {
      await submitContactForm({
        userId: user?.id ?? null,
        name: parsed.data.name,
        email: parsed.data.email,
        city: parsed.data.city,
        topic: "Newsletter & Investor Guidebook",
        message: [
          "Lead Magnet: Bengaluru Startup & Investor's Guidebook (Free Newsletter Edition)",
          `Company / Startup: ${parsed.data.company || "Not specified"}`,
          `City: ${parsed.data.city}`,
        ].join("\n"),
      });
      setSent(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          {/* Left column: Value proposition */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 label-mono text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Free Digital Guidebook · Newsletter
            </span>
            <h1 className="mt-5 text-display-xl text-foreground">
              The Bengaluru Startup &amp; Investor&apos;s Guidebook
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Subscribe to the TechKnowHub newsletter and get our practical playbook for Bengaluru founders and SMBs —
              covering incorporation, investor-ready pitch decks, and lean launch execution.
            </p>

            <div className="mt-8 rounded-3xl bg-pastel-lavender p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-background/80 shadow-card">
                  <BookOpen className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <div className="label-mono opacity-70">What&apos;s inside</div>
                  <div className="font-display text-lg font-semibold">4 Founder-Tested Playbooks</div>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-sm">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs text-muted-foreground">
              100% free. No spam, no payment required — just practical dispatches and service updates for Bengaluru businesses.
            </p>
          </div>

          {/* Right column: Email capture card */}
          <div className="rounded-[32px] border border-border bg-card p-7 shadow-elevated sm:p-10">
            {sent ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pastel-mint">
                  <CheckCircle2 className="h-7 w-7 text-primary" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  You&apos;re subscribed!
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We&apos;ve registered <strong className="text-foreground">{email}</strong> for the{" "}
                  <strong className="text-foreground">Bengaluru Startup &amp; Investor&apos;s Guidebook</strong> and our
                  newsletter dispatches.
                </p>
                <div className="mt-7 rounded-2xl border border-border bg-surface p-4 text-left text-xs text-muted-foreground">
                  <div className="font-semibold text-foreground">Need hands-on help launching or pitching?</div>
                  <p className="mt-1">
                    Explore our fixed-scope services — from Investor Pitch Decks and Logo Kits to 7-Day Landing Pages.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
                  >
                    Browse services <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    Back to home
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 text-primary">
                  <Mail className="h-4 w-4" />
                  <span className="label-mono">Get instant newsletter access</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Send me the free guidebook
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Enter your details below to receive the guidebook and join our Bengaluru startup newsletter.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="gb-name" className="mb-1.5 block text-xs font-medium text-foreground">
                      Full name *
                    </label>
                    <input
                      id="gb-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    />
                    {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="gb-email" className="mb-1.5 block text-xs font-medium text-foreground">
                      Work or founder email *
                    </label>
                    <input
                      id="gb-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@startup.in"
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gb-company" className="mb-1.5 block text-xs font-medium text-foreground">
                        Startup / Company (optional)
                      </label>
                      <input
                        id="gb-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Stealth / Acme Labs"
                        className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="gb-city" className="mb-1.5 block text-xs font-medium text-foreground">
                        City *
                      </label>
                      <input
                        id="gb-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                      />
                      {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
                    </div>
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Get the Free Guidebook"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-[11px] text-muted-foreground">
                    By subscribing, you agree to our{" "}
                    <Link to="/legal/$doc" params={{ doc: "privacy" }} className="underline hover:text-foreground">
                      Privacy Policy
                    </Link>
                    . Unsubscribe anytime.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
