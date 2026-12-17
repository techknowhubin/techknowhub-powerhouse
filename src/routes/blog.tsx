import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { ArrowRight, Calendar } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/blog")({
  beforeLoad: () => {
    if (!FEATURES.blog) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.blog ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Blog & Dispatches — TechKnowHub" },
      { name: "description", content: "Playbooks, founder stories, and ecosystem updates from TechKnowHub across India." },
    ],
  }),
  component: BlogPage,
});

const POSTS = [
  {
    slug: "india-tier2-founder-playbooks",
    tag: "Ecosystem",
    date: "Dec 2026",
    title: "Why tier-2 cities are India's next startup engine",
    excerpt: "From Vijayawada QSRs to Visakhapatnam cloud kitchens — how local operators use shared playbooks and Member IDs to launch faster.",
    to: "/network",
  },
  {
    slug: "member-id-network-launch",
    tag: "Product",
    date: "Nov 2026",
    title: "One Member ID for coworking check-ins, intros, and digital kits",
    excerpt: "How your TechKnowHub Member ID connects your Ideas Hub posts, partner venue perks, and marketplace library in one dashboard.",
    to: "/membership",
  },
  {
    slug: "eco-solutions-fixed-scope",
    tag: "Services",
    date: "Oct 2026",
    title: "Fixed-scope execution for founders: GST, branding, and automation",
    excerpt: "Why we publish deliverables and timelines upfront across 27 startup services — and when a ₹49 template is all you need.",
    to: "/services",
  },
];

function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <span className="label-mono text-primary">Dispatches</span>
        <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          TechKnowHub Blog
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Notes on building startups and small businesses in India — playbooks, ecosystem updates, and founder stories.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="label-mono text-primary">{p.tag}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {p.date}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </div>
              <Link
                to={p.to}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Explore pillar <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
