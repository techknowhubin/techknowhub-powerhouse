import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Lock, Mail, MapPin, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Join TechKnowHub" },
      { name: "description", content: "Create your account and get your TechKnowHub Member ID." },
    ],
  }),
  component: SignupPage,
});

const CITIES = ["Bengaluru", "Hyderabad", "Vijayawada", "Visakhapatnam", "Chennai", "Mumbai"] as const;

function SignupPage() {
  const { user, profile } = useAuth();
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState<string>("Bengaluru");
  const [role, setRole] = useState("Founder");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdNotice, setCreatedNotice] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const supabase = getSupabaseBrowserClient();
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
        setCreatedNotice("Your account is active and your TechKnowHub Member ID has been issued.");
      } else {
        setCreatedNotice(
          "Account created! Check your email inbox to confirm your address, then log in to view your Member ID.",
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="relative flex min-h-[75vh] items-center justify-center px-4 py-16 sm:px-6">
        <div className="pointer-events-none absolute inset-0 node-mesh opacity-35" />
        <div className="relative w-full max-w-md rounded-3xl border border-border bg-surface/90 p-8 shadow-sm backdrop-blur">
          <span className="label-mono text-primary">Join the ecosystem</span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-foreground">
            Get your Member ID.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Receive a unique Member ID (e.g. <span className="font-mono text-foreground">TKH-KA-BLR-01001</span>) and unlock cart, orders, and community features.
          </p>

          {user && profile ? (
            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle2 className="h-4 w-4" /> Member ID Active
              </div>
              <div className="mt-2 font-mono text-xl font-semibold text-foreground">
                {profile.member_id}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {profile.full_name} · {profile.role} · {profile.city} ({profile.tier})
              </p>
              <div className="mt-4 flex gap-3">
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-electric px-4 py-2 text-xs font-semibold text-white"
                >
                  Explore Marketplace <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : createdNotice ? (
            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm">
              <div className="flex items-center gap-2 font-semibold text-primary">
                <CheckCircle2 className="h-4 w-4" /> Welcome to TechKnowHub
              </div>
              <p className="mt-2 text-muted-foreground">{createdNotice}</p>
              <Link
                to="/login"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-electric px-4 py-2 text-xs font-semibold text-white"
              >
                Go to Log in <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Full name
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aditi Rao"
                    className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    City
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    Role
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Founder"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@startup.in"
                    className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {submitting ? "Creating account..." : "Create Member ID"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
