import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { useTheme } from "./theme-provider";
import { serviceCategories } from "@/data/services";
import { FEATURES } from "@/config/features";

const categories = serviceCategories.filter((c) => c !== "All");

export function SiteFooter() {
  const { settings } = useTheme();
  const city =
    !settings.support_city || settings.support_city.toLowerCase() === "hyderabad"
      ? "Bengaluru"
      : settings.support_city;

  const companyLinks = [
    ...(FEATURES.about ? [{ to: "/about", label: "About" }] : []),
    ...(FEATURES.contact ? [{ to: "/contact", label: "Contact" }] : []),
    ...(FEATURES.guidebook ? [{ to: "/guidebook", label: "Free Guidebook" }] : []),
    ...(FEATURES.blog ? [{ to: "/blog", label: "Blog" }] : []),
  ];

  const legalLinks = FEATURES.legal
    ? [
        { doc: "terms", label: "Terms" },
        { doc: "privacy", label: "Privacy" },
        { doc: "refunds", label: "Refund Policy" },
        { doc: "guidelines", label: "Guidelines" },
      ]
    : [];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[oklch(0.14_0.03_265)] text-[oklch(0.92_0.02_260)]">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 node-mesh opacity-40" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_0.8fr_0.8fr]">
          <div>
            <div className="mb-4 [&_span]:!text-white">
              <Logo />
            </div>
            <p className="max-w-xs text-sm text-[oklch(0.72_0.03_258)]">
              {settings.tagline || "Trusted startup & business execution services from Bengaluru."}
            </p>
            <div className="mt-4 space-y-1 text-xs text-[oklch(0.72_0.03_258)]">
              <div>
                <a href={`mailto:${settings.contact_email}`} className="transition-colors hover:text-white">
                  {settings.contact_email}
                </a>
              </div>
              <div className="label-mono text-[oklch(0.68_0.03_258)]">{city}, India</div>
            </div>
          </div>

          {FEATURES.services && (
            <div>
              <h4 className="mb-3 label-mono text-[oklch(0.78_0.06_262)]">Services</h4>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      to="/services"
                      search={{ category: cat } as never}
                      className="text-[oklch(0.82_0.02_260)] transition-colors hover:text-white"
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="mb-3 label-mono text-[oklch(0.78_0.06_262)]">Company</h4>
            <ul className="space-y-2 text-sm">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to as never}
                    className="text-[oklch(0.82_0.02_260)] transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {legalLinks.length > 0 && (
            <div>
              <h4 className="mb-3 label-mono text-[oklch(0.78_0.06_262)]">Legal</h4>
              <ul className="space-y-2 text-sm">
                {legalLinks.map((l) => (
                  <li key={l.doc}>
                    <Link
                      to="/legal/$doc"
                      params={{ doc: l.doc }}
                      className="text-[oklch(0.82_0.02_260)] transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs md:flex-row md:items-center">
          <p className="label-mono text-[oklch(0.7_0.03_258)]">
            {settings.site_name} · Eco Solutions · {city}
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
