import { Link } from "@tanstack/react-router";
import { LogOut, Menu, ShieldCheck, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { useTheme } from "./theme-provider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useAuth } from "@/lib/auth-context";
import { FEATURES, type FeatureKey } from "@/config/features";

type NavItem = {
  to: string;
  label: string;
  hash?: string;
  feature: FeatureKey;
  settingsKey?: "enable_network" | "enable_marketplace" | "enable_services" | "enable_tools" | "enable_membership";
};

const baseNav: NavItem[] = [
  { to: "/services", label: "Services", feature: "services", settingsKey: "enable_services" },
  { to: "/", hash: "how-it-works", label: "How it works", feature: "services" },
  { to: "/guidebook", label: "Free Guidebook", feature: "guidebook" },
  { to: "/about", label: "About", feature: "about" },
  { to: "/contact", label: "Contact", feature: "contact" },
];

const pillarNav: NavItem[] = [
  { to: "/network", label: "Network", feature: "network", settingsKey: "enable_network" },
  { to: "/marketplace", label: "Marketplace", feature: "marketplace", settingsKey: "enable_marketplace" },
  { to: "/tools", label: "Tools", feature: "tools", settingsKey: "enable_tools" },
  { to: "/membership", label: "Membership", feature: "membership", settingsKey: "enable_membership" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, profile, cartCount, signOut } = useAuth();
  const { settings } = useTheme();
  const isAdmin = user?.app_metadata?.role === "admin";

  const isNavVisible = (item: NavItem) => {
    if (!FEATURES[item.feature]) return false;
    if (item.feature === "services") return true;
    if (item.settingsKey) return Boolean(settings[item.settingsKey]);
    return true;
  };

  const nav = [...baseNav.filter(isNavVisible), ...pillarNav.filter(isNavVisible)];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      {settings.announcement_enabled && settings.announcement_text && (
        <div className="bg-gradient-electric px-4 py-1.5 text-center text-xs font-medium text-white">
          {settings.announcement_text}
        </div>
      )}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to + (item.hash ?? "")}
              to={item.to as never}
              hash={item.hash}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "bg-accent text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {settings.allow_theme_toggle && <ThemeToggle />}

          {FEATURES.cart && (
            <Link
              to="/cart"
              aria-label="Cart"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 text-foreground transition-colors hover:bg-accent"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-semibold text-coral-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {FEATURES.auth && (
            user ? (
              <div className="hidden items-center gap-2 md:flex">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" /> Admin
                  </Link>
                )}
                {FEATURES.dashboard && (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <User className="h-3.5 w-3.5 text-primary" />
                    Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => signOut()}
                  aria-label="Sign out"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden rounded-full border border-border bg-surface/60 px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent md:inline-flex"
              >
                Login
              </Link>
            )
          )}

          {FEATURES.services && (
            <Link
              to="/services"
              className="hidden rounded-full bg-gradient-electric px-4 py-2 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02] md:inline-flex"
            >
              Request a service
            </Link>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[300px] flex-col justify-between sm:w-[340px]">
              <div>
                <SheetHeader className="text-left">
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {nav.map((item) => (
                    <Link
                      key={item.to + (item.hash ?? "")}
                      to={item.to as never}
                      hash={item.hash}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-border pt-4">
                {FEATURES.services && (
                  <Link
                    to="/services"
                    onClick={() => setOpen(false)}
                    className="w-full rounded-full bg-gradient-electric px-4 py-2.5 text-center text-sm font-semibold text-white shadow-glow-soft"
                  >
                    Request a service
                  </Link>
                )}
                {FEATURES.auth && (
                  user ? (
                    <div className="flex gap-2">
                      {FEATURES.dashboard && (
                        <Link
                          to="/dashboard"
                          onClick={() => setOpen(false)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-primary/40"
                        >
                          <User className="h-3.5 w-3.5 text-primary" />
                          {profile?.full_name?.split(" ")[0] || "Dashboard"}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          signOut();
                          setOpen(false);
                        }}
                        className="rounded-full border border-border px-4 py-2 text-sm font-medium"
                      >
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="w-full rounded-full border border-border px-4 py-2.5 text-center text-sm font-medium"
                    >
                      Login
                    </Link>
                  )
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
