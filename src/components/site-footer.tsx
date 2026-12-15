import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { useTheme } from "./theme-provider";

const groups: {
  title: string;
  links: { to: string; label: string; search?: Record<string, string>; params?: Record<string, string>; hash?: string }[];
}[] = [
  {
    title: "Network",
    links: [
      { to: "/network", label: "Browse ideas" },
      { to: "/network", search: { post: "1" }, label: "Post an idea" },
      { to: "/members", label: "Members directory" },
      { to: "/venues", label: "Partner venues" },
    ],
  },
  {
    title: "Marketplace & Tools",
    links: [
      { to: "/marketplace", label: "All digital products" },
      { to: "/marketplace", search: { price: "Free" }, label: "Free downloads" },
      { to: "/marketplace", search: { price: "Under ₹99" }, label: "Under ₹99" },
      { to: "/tools", label: "Tools directory" },
      { to: "/cart", label: "Cart & orders" },
    ],
  },
  {
    title: "Services",
    links: [
      { to: "/services", label: "Eco Solutions" },
      { to: "/services", search: { tier: "Starter" }, label: "Starter packages" },
      { to: "/contact", label: "Get a consultation" },
    ],
  },
  {
    title: "Account & Plans",
    links: [
      { to: "/membership", label: "Plans & pricing" },
      { to: "/dashboard", label: "Member dashboard" },
      { to: "/signup", label: "Get Member ID" },
      { to: "/login", label: "Log in" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/blog", label: "Blog" },
      { to: "/contact", label: "Contact" },
      { to: "/membership", hash: "faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/legal/$doc", params: { doc: "terms" }, label: "Terms" },
      { to: "/legal/$doc", params: { doc: "privacy" }, label: "Privacy" },
      { to: "/legal/$doc", params: { doc: "refunds" }, label: "Refunds" },
      { to: "/legal/$doc", params: { doc: "gst" }, label: "GST & Invoicing" },
      { to: "/legal/$doc", params: { doc: "dpdp" }, label: "DPDP Notice" },
      { to: "/legal/$doc", params: { doc: "license" }, label: "License" },
      { to: "/legal/$doc", params: { doc: "guidelines" }, label: "Guidelines" },
    ],
  },
];

export function SiteFooter() {
  const { settings } = useTheme();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[oklch(0.14_0.03_265)] text-[oklch(0.92_0.02_260)]">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 node-mesh opacity-40" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_repeat(6,_1fr)]">
          <div>
            <div className="mb-4 [&_span]:!text-white">
              <Logo />
            </div>
            <p className="max-w-xs text-sm text-[oklch(0.72_0.03_258)]">
              {settings.tagline}
            </p>
            <div className="mt-4 text-xs text-[oklch(0.68_0.03_258)]">
              <a href={`mailto:${settings.contact_email}`} className="hover:text-white">
                {settings.contact_email}
              </a>
            </div>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-3 label-mono text-[oklch(0.78_0.06_262)]">{g.title}</h4>
              <ul className="space-y-2 text-sm">
                {g.links.map((l) => (
                  <li key={g.title + l.label}>
                    <Link
                      to={l.to as never}
                      search={l.search as never}
                      params={l.params as never}
                      hash={l.hash}
                      className="text-[oklch(0.82_0.02_260)] transition-colors hover:text-white"
                    >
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
            {settings.site_name} · The Powerhouse of Startups and Businesses · {settings.support_city}
          </p>
          <div className="flex items-center gap-4 text-[oklch(0.7_0.03_258)]">
            <Link to="/admin" className="hover:text-white">
              Admin Panel
            </Link>
            <span>·</span>
            <span>© {new Date().getFullYear()} {settings.site_name}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
