import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const DOCS: Record<string, { title: string; updated: string; sections: { heading: string; body: string }[] }> = {
  terms: {
    title: "Terms of Service",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Ecosystem Membership",
        body: "Your TechKnowHub Member ID grants access to the Ideas Hub, Members Directory, Partner Venues, and Marketplace according to your active tier (Community, Connect, or Powerhouse).",
      },
      {
        heading: "2. Services & Engagements",
        body: "Eco Solutions services are scoped with explicit deliverables and timelines prior to kickoff. Intros between members on the Network are always free and carry zero equity or finder fees.",
      },
      {
        heading: "3. Account Conduct",
        body: "Members are responsible for accurate profile information and respectful outreach. Spam, unsolicited bulk pitching, or misuse of directory contact details may result in account suspension.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Data We Collect",
        body: "We store the profile details you provide during signup (name, city, role, skills, bio), your posted ideas, intro requests, cart/order records, and contact submissions.",
      },
      {
        heading: "2. Venue Presence",
        body: "Check-ins at partner coworking spaces and cafés are strictly opt-in. You can check out at any time from the Venues page or your Dashboard.",
      },
      {
        heading: "3. Security & Storage",
        body: "Authentication and structured data are protected by Supabase Row Level Security (RLS). Digital asset delivery is served separately via Cloudflare R2.",
      },
    ],
  },
  license: {
    title: "Marketplace Resource Licenses",
    updated: "December 2026",
    sections: [
      {
        heading: "Original License",
        body: "Use in unlimited personal or internal company projects. Redistribution or resale of the raw template files is not permitted.",
      },
      {
        heading: "Licensed",
        body: "Includes commercial usage rights for a single business entity or client engagement as specified on the resource card.",
      },
      {
        heading: "PLR (Private Label Rights)",
        body: "Customize, rebrand, and adapt for internal HR, legal, or operational use across your organization.",
      },
    ],
  },
  guidelines: {
    title: "Network & Community Guidelines",
    updated: "December 2026",
    sections: [
      {
        heading: "1. High-Signal Ideas",
        body: "Share clear problem statements, current stage, and what you are looking for (co-founder, investor, mentor, or operator).",
      },
      {
        heading: "2. Respectful Intros",
        body: "When requesting an intro, explain how you can contribute or why there is a mutual fit. Never scrape member IDs or send automated outreach.",
      },
      {
        heading: "3. Zero Equity Intros",
        body: "TechKnowHub never charges commission or takes equity for introductions made through the Ideas Hub or Partner Venues.",
      },
    ],
  },
};

export const Route = createFileRoute("/legal/$doc")({
  head: () => ({ meta: [{ title: "Legal — TechKnowHub" }] }),
  component: LegalDocPage,
});

function LegalDocPage() {
  const { doc } = Route.useParams();
  const content = DOCS[doc] ?? DOCS.terms;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back home
        </Link>
        <div className="mt-4">
          <span className="label-mono text-primary">Legal · Updated {content.updated}</span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            {content.title}
          </h1>
        </div>
        <div className="mt-8 space-y-6 rounded-3xl border border-border bg-surface p-8">
          {content.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-lg font-semibold text-foreground">{s.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
