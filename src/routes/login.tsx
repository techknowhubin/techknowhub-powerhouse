import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/auth-context";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import "@/components/login-split.css";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — TechKnowHub" },
      {
        name: "description",
        content:
          "Sign in to your TechKnowHub Member ID for ideas, partner venues, digital kits, and founder services.",
      },
    ],
  }),
  component: LoginPage,
});

const TESTIMONIALS = [
  {
    quote:
      "Found my technical co-founder through the Ideas Hub in three days. Having one Member ID across Hyderabad venues made meeting up effortless.",
    name: "Aditi Rao",
    role: "Founder, Kirana SaaS · Hyderabad",
    initials: "AR",
    gradient: "from-[#f6b6a0] to-[#8d6ab8]",
  },
  {
    quote:
      "The Financial Model and Pitch Deck kit saved us weeks before our pre-seed round. Everything is built for Indian founders.",
    name: "Vikram Iyer",
    role: "Cloud Kitchen Founder · Bangalore",
    initials: "VI",
    gradient: "from-[#9aa3b8] to-[#3c4256]",
  },
  {
    quote:
      "Eco Solutions handled our GST setup and WhatsApp automation with zero fluff. Fixed scope, clear deliverables, fast turnaround.",
    name: "Lakshmi Devi",
    role: "Handloom Marketplace · Vijayawada",
    initials: "LD",
    gradient: "from-[#ffb36b] to-[#5b6cd6]",
  },
];

const CITIES = ["Bengaluru", "Hyderabad", "Vijayawada", "Visakhapatnam", "Chennai", "Mumbai"] as const;

function LoginPage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { settings } = useTheme();
  const shellRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState<string>("Bengaluru");
  const [role, setRole] = useState("Founder");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const m = new URLSearchParams(window.location.search).get("mode");
      if (m === "signup") setMode("signup");
    }
  }, []);

  function switchMode(next: "signin" | "signup") {
    setMode(next);
    setError(null);
    setNotice(null);
  }

  // WAAPI staggered entrance choreography (respects prefers-reduced-motion)
  useEffect(() => {
    const root = shellRef.current;
    if (!root || typeof root.animate !== "function") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const expo = "cubic-bezier(0.16, 1, 0.3, 1)";
    const quint = "cubic-bezier(0.22, 1, 0.36, 1)";
    const anims: Animation[] = [];

    const targets = root.querySelectorAll<HTMLElement>("[data-enter]");
    targets.forEach((el, idx) => {
      const kind = el.dataset.enter;
      const delay = Math.min(idx * 55, 500);
      anims.push(
        el.animate(
          [
            {
              opacity: 0,
              transform: kind === "hero" ? "translate3d(0, 18px, 0)" : "translate3d(0, 10px, 0)",
            },
            { opacity: 1, transform: "none" },
          ],
          {
            delay,
            duration: kind === "hero" ? 760 : 560,
            easing: kind === "hero" ? expo : quint,
            fill: "both",
          },
        ),
      );
    });

    return () => {
      anims.forEach((a) => a.cancel());
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);

    try {
      const supabase = getSupabaseBrowserClient();

      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              city,
              role: role.trim() || "Founder",
            },
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          return;
        }

        if (data.session) {
          navigate({ to: "/dashboard" });
        } else {
          setNotice(
            "Account created! Check your email inbox to confirm your address, then sign in to view your Member ID.",
          );
          setMode("signin");
        }
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      navigate({ to: "/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleForgotPassword() {
    setError(null);
    setNotice(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Enter your email address first so we can send a password reset link.");
      document.getElementById("login-email")?.focus();
      return;
    }

    try {
      const supabase = getSupabaseBrowserClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(trimmed, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) {
        setError(resetError.message);
        return;
      }
      setNotice(`Password reset link sent to ${trimmed}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send reset link.");
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });
      if (oauthError) setError(oauthError.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed.");
    }
  }

  const marqueeStrip = (
    <div className="tkh-reel -mx-6 py-1 sm:-mx-10 lg:-mx-12" aria-label="Founder stories">
      <div className="tkh-reel-track px-6 sm:px-10 lg:px-12">
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
          <figure
            key={`${t.name}-${idx}`}
            aria-hidden={idx >= TESTIMONIALS.length}
            className="tkh-reel-card"
          >
            <blockquote className="text-[13.5px] leading-relaxed text-white/85">
              "{t.quote}"
            </blockquote>
            <figcaption className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold text-white/95">{t.name}</div>
                <div className="truncate text-[11.5px] text-white/50">{t.role}</div>
              </div>
              <span
                aria-hidden="true"
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br ${t.gradient} text-[11px] font-semibold text-white ring-1 ring-white/20`}
              >
                {t.initials}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );

  return (
    <div ref={shellRef} className="tkh-login-shell">
      {/* ============================ LEFT BRAND PANEL ============================ */}
      <aside
        aria-label="About TechKnowHub"
        className="tkh-login-brand px-6 py-7 text-white sm:px-10 md:py-9 lg:px-12"
      >
        <div className="pointer-events-none absolute inset-0 node-mesh opacity-35" />

        <div data-enter="hero" className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center">
            <img
              src="/site-logo-dark.png"
              alt={settings.site_name}
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop mid content */}
        <div className="tkh-desktop-only relative z-10 my-auto py-8">
          <div className="space-y-8">
            <div data-enter="hero" className="max-w-[360px]">
              <h2 className="font-display text-[30px] font-semibold leading-[1.18] tracking-tight text-[#e5e6ee]">
                Build calmly.
                <br />
                Grow with your network.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                One Member ID for ideas, partner venues, digital kits, and founder services across India.
              </p>
            </div>

            {marqueeStrip}
          </div>
        </div>

        {/* Mobile top headline only */}
        <div className="tkh-mobile-only relative z-10 mt-6">
          <h2 className="font-display text-2xl font-semibold leading-tight text-[#e5e6ee]">
            Build calmly. Grow with your network.
          </h2>
          <p className="mt-2 text-sm text-white/65">
            One Member ID for ideas, partner venues, digital kits, and founder services.
          </p>
        </div>

        <p data-enter="quiet" className="tkh-desktop-only relative z-10 text-xs text-white/50">
          © {new Date().getFullYear()} {settings.site_name}. All rights reserved.
        </p>
      </aside>

      {/* ============================ RIGHT AUTH PANEL ============================ */}
      <main className="tkh-login-auth bg-background text-foreground">
        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <section className="w-full max-w-[402px]" aria-labelledby="signin-title">
            <div data-enter="form" className="text-center">
              <h1
                id="signin-title"
                className="font-display text-[32px] font-semibold leading-tight tracking-tight text-foreground"
              >
                {mode === "signup" ? "Get your Member ID." : "Hello again!"}
              </h1>
              <p className="mt-1 text-base text-muted-foreground">
                {mode === "signup"
                  ? "Join TechKnowHub and unlock your digital card."
                  : "Sign in to carry on."}
              </p>
            </div>

            {user ? (
              <div
                data-enter="form"
                className="mt-7 rounded-2xl border border-border bg-surface p-6 text-sm"
              >
                <p className="font-medium text-foreground">
                  Signed in as{" "}
                  <span className="font-mono text-primary">
                    {profile?.member_id ?? user.email}
                  </span>
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-electric px-5 py-2.5 text-xs font-semibold text-white shadow-glow-soft"
                  >
                    Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/marketplace"
                    className="inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-xs font-medium text-foreground hover:bg-accent"
                  >
                    Browse Marketplace
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-7">
                {error && (
                  <div className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
                    {error}
                  </div>
                )}

                {notice && (
                  <div className="mb-4 rounded-lg border border-growth/40 bg-growth/10 px-3.5 py-2.5 text-xs text-growth">
                    {notice}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === "signup" && (
                    <>
                      <div data-enter="form">
                        <label htmlFor="signup-name" className="mb-1.5 block text-sm text-muted-foreground">
                          Full name
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <input
                            id="signup-name"
                            type="text"
                            required
                            autoComplete="name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Aditi Rao"
                            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                          />
                        </div>
                      </div>

                      <div data-enter="form" className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="signup-city" className="mb-1.5 block text-sm text-muted-foreground">
                            City
                          </label>
                          <select
                            id="signup-city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                          >
                            {CITIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="signup-role" className="mb-1.5 block text-sm text-muted-foreground">
                            Role
                          </label>
                          <input
                            id="signup-role"
                            type="text"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            placeholder="Founder"
                            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div data-enter="form">
                    <label htmlFor="login-email" className="mb-1.5 block text-sm text-muted-foreground">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@startup.in"
                        className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                      />
                    </div>
                  </div>

                  <div data-enter="form">
                    <label htmlFor="login-password" className="mb-1.5 block text-sm text-muted-foreground">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={mode === "signup" ? 6 : undefined}
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={mode === "signup" ? "Minimum 6 characters" : "Enter your password"}
                        className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-10 text-sm text-foreground outline-none transition-colors focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {mode === "signin" && (
                    <div data-enter="form" className="flex items-center justify-between text-sm">
                      <label className="inline-flex cursor-pointer items-center gap-2.5 text-foreground">
                        <span className="relative flex h-4 w-4 items-center justify-center">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="peer sr-only"
                          />
                          <span className="flex h-4 w-4 items-center justify-center rounded border border-border bg-surface peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background">
                            {rememberMe && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                        </span>
                        <span>Remember me</span>
                      </label>

                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="font-medium text-foreground hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  <div data-enter="form" className="flex justify-center pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-electric text-sm font-semibold text-white shadow-glow-soft transition-opacity hover:opacity-95 disabled:opacity-60"
                    >
                      {submitting
                        ? mode === "signup"
                          ? "Creating Member ID..."
                          : "Signing in..."
                        : mode === "signup"
                          ? "Create Member ID"
                          : "Sign in"}
                    </button>
                  </div>
                </form>

                <div data-enter="form" className="my-6 flex items-center gap-4" role="separator">
                  <span className="h-px flex-1 bg-border" />
                  <span className="whitespace-nowrap text-xs text-muted-foreground">
                    Or continue with
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>

                <div data-enter="form" className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-border bg-surface text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </div>

                <p data-enter="quiet" className="mt-6 text-center text-sm text-muted-foreground">
                  {mode === "signup" ? (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="font-semibold text-foreground hover:underline"
                      >
                        Sign in
                      </button>
                    </>
                  ) : (
                    <>
                      New to TechKnowHub?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="font-semibold text-foreground hover:underline"
                      >
                        Create an account
                      </button>
                    </>
                  )}
                </p>
              </div>
            )}
          </section>
        </div>

        <nav
          data-enter="quiet"
          aria-label="Legal"
          className="flex justify-center gap-5 px-6 pb-8 pt-2 text-sm text-muted-foreground"
        >
          <Link to="/legal/$doc" params={{ doc: "terms" }} className="hover:text-foreground">
            Terms
          </Link>
          <Link to="/legal/$doc" params={{ doc: "privacy" }} className="hover:text-foreground">
            Privacy
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Support
          </Link>
        </nav>
      </main>

      {/* Mobile bottom brand band */}
      <section className="tkh-mobile-only tkh-login-brand px-6 py-10 text-white">
        <div className="pointer-events-none absolute inset-0 node-mesh opacity-35" />
        <div className="relative z-10 space-y-8">
          {marqueeStrip}
          <p className="text-center text-xs text-white/50">
            © {new Date().getFullYear()} {settings.site_name}. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}
