import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Check,
  Flame,
  Lightbulb,
  Moon,
  Palette,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sun,
  Trash2,
  Users2,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/auth-context";
import {
  adminDeleteIdea,
  adminToggleIdeaHot,
  adminUpdateProfileTier,
  adminUpdateStatus,
  DEFAULT_SITE_SETTINGS,
  fetchAdminOverview,
  fetchAllProfilesAdmin,
  fetchIdeas,
  fetchSiteSettings,
  updateSiteSettings,
  type SiteSettingsRow,
} from "@/lib/supabase/queries";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — TechKnowHub" },
      { name: "description", content: "Backend Admin Panel for TechKnowHub theme, site controls, operations, and moderation." },
    ],
  }),
  component: AdminPanelPage,
});

type AdminTab = "site" | "operations" | "ideas" | "members";

function AdminPanelPage() {
  const { user, loading } = useAuth();
  const { setTheme } = useTheme();
  const queryClient = useQueryClient();
  const isAdmin = user?.app_metadata?.role === "admin";
  const [tab, setTab] = useState<AdminTab>("site");

  const { data: siteSettings = DEFAULT_SITE_SETTINGS } = useQuery({
    queryKey: ["site_settings"],
    queryFn: fetchSiteSettings,
    initialData: DEFAULT_SITE_SETTINGS,
  });

  const [form, setForm] = useState<SiteSettingsRow>(DEFAULT_SITE_SETTINGS);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setForm(siteSettings);
  }, [siteSettings]);

  const { data: adminData } = useQuery({
    queryKey: ["admin_overview"],
    queryFn: fetchAdminOverview,
    enabled: Boolean(user && isAdmin),
  });

  const { data: ideas = [] } = useQuery({
    queryKey: ["ideas"],
    queryFn: fetchIdeas,
    enabled: Boolean(user && isAdmin),
  });

  const { data: memberProfiles = [] } = useQuery({
    queryKey: ["admin_profiles"],
    queryFn: fetchAllProfilesAdmin,
    enabled: Boolean(user && isAdmin),
  });

  const saveSettingsMutation = useMutation({
    mutationFn: (patch: Partial<SiteSettingsRow>) => updateSiteSettings(patch),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["site_settings"] });
      if (form.default_theme === "light" || form.default_theme === "dark") {
        setTheme(form.default_theme);
      }
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({
      table,
      id,
      status,
    }: {
      table: "contact_submissions" | "service_requests" | "membership_requests" | "orders";
      id: string;
      status: string;
    }) => adminUpdateStatus(table, id, status),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin_overview"] });
    },
  });

  const hotMutation = useMutation({
    mutationFn: ({ id, hot }: { id: string; hot: boolean }) => adminToggleIdeaHot(id, hot),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["ideas"] });
    },
  });

  const deleteIdeaMutation = useMutation({
    mutationFn: (id: string) => adminDeleteIdea(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["ideas"] });
    },
  });

  const tierMutation = useMutation({
    mutationFn: ({ id, tier }: { id: string; tier: "Community" | "Connect" | "Powerhouse" }) =>
      adminUpdateProfileTier(id, tier),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin_profiles"] });
    },
  });

  function handleSaveSite(e: FormEvent) {
    e.preventDefault();
    saveSettingsMutation.mutate({
      site_name: form.site_name,
      tagline: form.tagline,
      default_theme: form.default_theme,
      allow_theme_toggle: form.allow_theme_toggle,
      maintenance_mode: form.maintenance_mode,
      announcement_enabled: form.announcement_enabled,
      announcement_text: form.announcement_text,
      contact_email: form.contact_email,
      support_city: form.support_city,
      enable_network: form.enable_network,
      enable_marketplace: form.enable_marketplace,
      enable_services: form.enable_services,
      enable_tools: form.enable_tools,
      enable_membership: form.enable_membership,
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto min-h-[75vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="rounded-3xl border border-border bg-surface p-10 text-center text-sm text-muted-foreground">
            Checking admin permissions...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-border bg-surface p-10 text-center">
            <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Admin Panel Sign-in</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in with an operator account (<span className="font-mono">app_metadata.role = "admin"</span>) to access site controls, theme settings, and operations.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
            >
              Log in <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-8 text-center">
            <ShieldAlert className="mx-auto h-10 w-10 text-coral" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Admin Access Required</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              You are signed in as <span className="font-mono text-foreground">{user.email}</span>, which does not have operator admin privileges yet.
            </p>
            <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-left text-xs text-muted-foreground">
              <div>User ID: <span className="font-mono text-foreground">{user.id}</span></div>
              <div className="mt-1">
                To grant admin access, set <span className="font-mono text-foreground">raw_app_meta_data = {'{"role":"admin"}'}</span> for this user in Supabase Auth.
              </div>
            </div>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
            >
              Back to Member Dashboard
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="label-mono text-primary">Backend Control Center</span>
                <h1 className="mt-1 font-display text-3xl font-semibold text-foreground">
                  TechKnowHub Admin Panel
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Control website theme, feature pillars, announcements, member tiers, ideas, and operations.
                </p>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold hover:bg-accent"
              >
                Member Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-3">
              {(
                [
                  { id: "site", label: "Site & Theme Controls", icon: Palette },
                  { id: "operations", label: "Operations & Orders", icon: Sliders },
                  { id: "ideas", label: "Ideas Moderation", icon: Lightbulb },
                  { id: "members", label: "Members & Tiers", icon: Users2 },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-gradient-electric text-white shadow-glow-soft"
                        : "border border-border bg-surface text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {tab === "site" && (
              <form onSubmit={handleSaveSite} className="grid gap-8 lg:grid-cols-2">
                {/* Theme & Appearance */}
                <section className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Palette className="h-5 w-5 text-primary" />
                      <h2 className="font-display text-xl font-semibold">Theme & Appearance</h2>
                    </div>
                    {savedBanner && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-growth/15 px-3 py-1 text-xs font-medium text-growth">
                        <Check className="h-3.5 w-3.5" /> Saved
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-medium text-muted-foreground">
                      Default Website Theme
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "light", label: "Light", icon: Sun },
                          { id: "dark", label: "Dark", icon: Moon },
                          { id: "system", label: "System", icon: Settings2 },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        const active = form.default_theme === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, default_theme: opt.id }))}
                            className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors ${
                              active
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <Icon className="h-4 w-4" /> {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <ToggleRow
                    label="Allow visitors to toggle Light / Dark theme"
                    description="When disabled, the site enforces the Default Website Theme above."
                    checked={form.allow_theme_toggle}
                    onChange={(v) => setForm((f) => ({ ...f, allow_theme_toggle: v }))}
                  />

                  <ToggleRow
                    label="Show top announcement bar"
                    description="Displays a highlighted banner across all pages."
                    checked={form.announcement_enabled}
                    onChange={(v) => setForm((f) => ({ ...f, announcement_enabled: v }))}
                  />

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Announcement Text
                    </span>
                    <input
                      value={form.announcement_text}
                      onChange={(e) => setForm((f) => ({ ...f, announcement_text: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>

                  <ToggleRow
                    label="Maintenance Mode"
                    description="Marks the platform as undergoing maintenance for non-admin visitors."
                    checked={form.maintenance_mode}
                    onChange={(v) => setForm((f) => ({ ...f, maintenance_mode: v }))}
                  />
                </section>

                {/* Feature Pillars & Brand */}
                <section className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8">
                  <div className="flex items-center gap-2">
                    <Sliders className="h-5 w-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Site Controls & Pillars</h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Site Name</span>
                      <input
                        value={form.site_name}
                        onChange={(e) => setForm((f) => ({ ...f, site_name: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Contact Email</span>
                      <input
                        type="email"
                        value={form.contact_email}
                        onChange={(e) => setForm((f) => ({ ...f, contact_email: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">HQ / Support City</span>
                      <input
                        value={form.support_city}
                        onChange={(e) => setForm((f) => ({ ...f, support_city: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Footer Tagline</span>
                      <input
                        value={form.tagline}
                        onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <span className="block text-xs font-medium text-muted-foreground">
                      Active Navigation Pillars
                    </span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {(
                        [
                          { key: "enable_network", label: "Network & Ideas" },
                          { key: "enable_marketplace", label: "Marketplace" },
                          { key: "enable_services", label: "Eco Solutions" },
                          { key: "enable_tools", label: "Tools Directory" },
                          { key: "enable_membership", label: "Membership" },
                        ] as const
                      ).map((p) => (
                        <label
                          key={p.key}
                          className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                        >
                          <span>{p.label}</span>
                          <input
                            type="checkbox"
                            checked={form[p.key]}
                            onChange={(e) =>
                              setForm((f) => ({ ...f, [p.key]: e.target.checked }))
                            }
                            className="h-4 w-4 accent-primary"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={saveSettingsMutation.isPending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft disabled:opacity-60"
                  >
                    {saveSettingsMutation.isPending ? "Saving settings..." : "Save Site Settings"}
                  </button>
                </section>
              </form>
            )}

            {tab === "operations" && adminData && (
              <div className="grid gap-8 lg:grid-cols-2">
                <section className="space-y-3">
                  <h2 className="font-display text-lg font-semibold">
                    Service Requests ({adminData.serviceRequests.length})
                  </h2>
                  {adminData.serviceRequests.map((sr) => (
                    <div key={sr.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{sr.service_name}</div>
                        <div className="truncate text-xs text-muted-foreground">{sr.name} · {sr.email}</div>
                      </div>
                      <select
                        value={sr.status}
                        onChange={(e) =>
                          statusMutation.mutate({ table: "service_requests", id: sr.id, status: e.target.value })
                        }
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs"
                      >
                        {["new", "scheduled", "in_progress", "completed"].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </section>

                <section className="space-y-3">
                  <h2 className="font-display text-lg font-semibold">
                    Contact Submissions ({adminData.contacts.length})
                  </h2>
                  {adminData.contacts.map((cs) => (
                    <div key={cs.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{cs.topic} — {cs.name}</div>
                        <div className="truncate text-xs text-muted-foreground">{cs.email}</div>
                      </div>
                      <select
                        value={cs.status}
                        onChange={(e) =>
                          statusMutation.mutate({ table: "contact_submissions", id: cs.id, status: e.target.value })
                        }
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs"
                      >
                        {["new", "in_review", "resolved"].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </section>

                <section className="space-y-3">
                  <h2 className="font-display text-lg font-semibold">
                    Membership Requests ({adminData.membershipRequests.length})
                  </h2>
                  {adminData.membershipRequests.map((mr) => (
                    <div key={mr.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                      <div>
                        <div className="font-semibold">{mr.requested_tier} ({mr.billing_cycle})</div>
                        <div className="text-xs text-muted-foreground">₹{mr.amount}</div>
                      </div>
                      <select
                        value={mr.status}
                        onChange={(e) =>
                          statusMutation.mutate({ table: "membership_requests", id: mr.id, status: e.target.value })
                        }
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs"
                      >
                        {["pending", "active", "cancelled"].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </section>

                <section className="space-y-3">
                  <h2 className="font-display text-lg font-semibold">
                    Marketplace Orders ({adminData.orders.length})
                  </h2>
                  {adminData.orders.map((ord) => (
                    <div key={ord.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                      <div>
                        <div className="font-mono text-xs text-muted-foreground">{ord.id}</div>
                        <div className="font-semibold">₹{ord.total_amount}</div>
                      </div>
                      <select
                        value={ord.status}
                        onChange={(e) =>
                          statusMutation.mutate({ table: "orders", id: ord.id, status: e.target.value })
                        }
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs"
                      >
                        {["pending", "paid", "fulfilled", "cancelled"].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </section>
              </div>
            )}

            {tab === "ideas" && (
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold">Ideas Moderation ({ideas.length})</h2>
                {ideas.map((idea) => (
                  <div
                    key={idea.slug}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="label-mono text-primary">{idea.type}</span>
                        <span>· {idea.city}</span>
                        <span>· by {idea.postedBy.name}</span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-semibold">{idea.title}</h3>
                    </div>
                    {idea.id && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => hotMutation.mutate({ id: idea.id!, hot: !idea.hot })}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            idea.hot
                              ? "bg-coral text-coral-foreground"
                              : "border border-border bg-background text-muted-foreground"
                          }`}
                        >
                          <Flame className="h-3.5 w-3.5" /> {idea.hot ? "Hot" : "Mark Hot"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteIdeaMutation.mutate(idea.id!)}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === "members" && (
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold">
                  Registered Members ({memberProfiles.length})
                </h2>
                {memberProfiles.map((mp) => (
                  <div
                    key={mp.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="font-display text-base font-semibold">{mp.full_name}</div>
                      <div className="text-xs text-muted-foreground">
                        <span className="font-mono">{mp.member_id}</span> · {mp.role} · {mp.city}
                      </div>
                    </div>
                    <select
                      value={mp.tier}
                      onChange={(e) =>
                        tierMutation.mutate({
                          id: mp.id,
                          tier: e.target.value as "Community" | "Connect" | "Powerhouse",
                        })
                      }
                      className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium"
                    >
                      <option value="Community">Community</option>
                      <option value="Connect">Connect</option>
                      <option value="Powerhouse">Powerhouse</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-border bg-background p-4">
      <div>
        <div className="text-sm font-medium text-foreground">{label}</div>
        <div className="mt-0.5 text-xs text-muted-foreground">{description}</div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-primary"
      />
    </label>
  );
}
