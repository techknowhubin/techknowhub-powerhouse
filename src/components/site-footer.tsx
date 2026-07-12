import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

const groups = [
  {
    title: "Network",
    links: [
      { to: "/network", label: "Browse ideas" },
      { to: "/network/post-idea", label: "Post an idea" },
      { to: "/members", label: "Members directory" },
    ],
  },
  {
    title: "Marketplace",
    links: [
      { to: "/marketplace", label: "All resources" },
      { to: "/marketplace?filter=free", label: "Free downloads" },
      { to: "/marketplace?filter=under-99", label: "Under ₹99" },
    ],
  },
  {
    title: "Services",
    links: [
      { to: "/services", label: "Eco Solutions" },
      { to: "/services?tier=starter", label: "Starter packages" },
      { to: "/contact", label: "Get a consultation" },
    ],
  },
  {
    title: "Membership",
    links: [
      { to: "/membership", label: "Plans & pricing" },
      { to: "/venues", label: "Partner venues" },
      { to: "/account", label: "Your account" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/blog", label: "Blog" },
      { to: "/contact", label: "Contact" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/legal/terms", label: "Terms" },
      { to: "/legal/privacy", label: "Privacy" },
      { to: "/legal/license", label: "License" },
      { to: "/legal/network-guidelines", label: "Network guidelines" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-[oklch(0.14_0.03_265)] text-[oklch(0.92_0.02_260)]">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 node-mesh opacity-40" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_repeat(6,_1fr)]">
          <div>
            <div className="mb-4 [&_span]:!text-white">
              <Logo />
            </div>
            <p className="max-w-xs text-sm text-[oklch(0.72_0.03_258)]">
              Digital. Build. Automate. Scale. — Empowering startups and small businesses across India.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-3 label-mono text-[oklch(0.78_0.06_262)]">{g.title}</h4>
              <ul className="space-y-2 text-sm">
                {g.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-[oklch(0.82_0.02_260)] transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs md:flex-row md:items-center">
          <p className="label-mono text-[oklch(0.7_0.03_258)]">
            TechKnowHub · The Powerhouse of Startups and Businesses · Hyderabad
          </p>
          <p className="text-[oklch(0.7_0.03_258)]">© {new Date().getFullYear()} TechKnowHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
