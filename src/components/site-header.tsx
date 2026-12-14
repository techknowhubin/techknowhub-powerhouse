import { Link } from "@tanstack/react-router";
import { LogOut, Menu, ShieldCheck, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { useTheme } from "./theme-provider";
import { useAuth } from "@/lib/auth-context";

const allNav = [
  { to: "/network", label: "Network", key: "enable_network" },
  { to: "/marketplace", label: "Marketplace", key: "enable_marketplace" },
  { to: "/services", label: "Services", key: "enable_services" },
  { to: "/tools", label: "Tools", key: "enable_tools" },
  { to: "/membership", label: "Membership", key: "enable_membership" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, profile, cartCount, signOut } = useAuth();
  const { settings } = useTheme();
  const isAdmin = user?.app_metadata?.role === "admin";
  const nav = allNav.filter((item) => settings[item.key]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      {settings.announcement_enabled && settings.announcement_text && (
        <div className="bg-gradient-electric px-4 py-1.5 text-center text-xs font-medium text-white">
          {settings.announcement_text}
        </div>
      )}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "bg-accent text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {settings.allow_theme_toggle && <ThemeToggle />}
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
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15"
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Admin
                </Link>
              )}
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
              >
                <User className="h-3.5 w-3.5 text-primary" />
                {profile?.member_id ?? user.email?.split("@")[0]}
              </Link>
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
            <>
              <Link
                to="/login"
                className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="hidden rounded-full bg-gradient-electric px-4 py-2 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02] md:inline-flex"
              >
                Join Now
              </Link>
            </>
          )}
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 border-t border-border pt-4">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex flex-1 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs font-medium hover:border-primary/40"
                  >
                    <User className="h-3.5 w-3.5 text-primary" />
                    {profile?.member_id ?? user.email}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="rounded-full border border-border px-4 py-2.5 text-sm font-medium"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="flex-1 rounded-full border border-border px-4 py-2.5 text-center text-sm font-medium">
                    Log in
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-gradient-electric px-4 py-2.5 text-center text-sm font-semibold text-white shadow-glow-soft">
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
