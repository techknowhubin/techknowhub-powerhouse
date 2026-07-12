import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function ComingSoon({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 node-mesh opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-10 h-[500px] w-[500px] -translate-x-1/2 radial-glow" />
        <div className="relative mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 lg:py-36">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 label-mono text-primary">
            <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
          </span>
          <h1 className="mt-6 font-display text-[clamp(2rem,4vw+1rem,3rem)] font-semibold leading-tight text-foreground">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-muted-foreground">{description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4" /> Back to home
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-3 text-sm font-semibold text-white shadow-glow-soft"
            >
              Join the ecosystem
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

// re-export helper is not a route — this file uses createFileRoute below
export const Route = createFileRoute("/_coming-soon-helper")({
  component: () => null,
});
