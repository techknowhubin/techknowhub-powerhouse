import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Bell,
  Briefcase,
  Check,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
  FileText,
  Flame,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Moon,
  Palette,
  Plus,
  Search,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sun,
  Trash2,
  Users2,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AdminOverview, type AdminTabId } from "@/components/admin/admin-overview";
import { useTheme } from "@/components/theme-provider";
import { Modal } from "@/components/ui/modal";
import { useAuth } from "@/lib/auth-context";
import {
  adminCreatePartner,
  adminDeleteIdea,
  adminToggleIdeaHot,
  adminTogglePartnerVerified,
  adminUpdatePaymentRecord,
  adminUpdateProfileTier,
  adminUpdateServiceRequest,
  adminUpdateStatus,
  DEFAULT_SITE_SETTINGS,
  fetchAdminOverview,
  fetchAllProfilesAdmin,
  fetchAuditLogAdmin,
  fetchIdeas,
  fetchPartnersAdmin,
  fetchSiteSettings,
  updateSiteSettings,
  type SiteSettingsRow,
} from "@/lib/supabase/queries";
import type { Database } from "@/lib/supabase/database.types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — TechKnowHub" },
      {
        name: "description",
        content:
          "Backend Admin Panel for TechKnowHub theme, site controls, partners, UPI payments, and operations.",
      },
    ],
  }),
  component: AdminPanelPage,
});

type ServiceReqRow = Database["public"]["Tables"]["service_requests"]["Row"];
type OpsFocus = "all" | "services" | "orders" | "memberships" | "contacts";

const SERVICE_STATUSES = [
  "new",
  "triaged",
  "quoted",
  "accepted",
  "paid",
  "in_progress",
  "in_review",
  "delivered",
  "completed",
  "cancelled",
] as const;

const TAB_TITLES: Record<AdminTabId, { title: string; subtitle: string }> = {
  overview: {
    title: "Admin Overview",
    subtitle: "Ecosystem revenue, UPI verification, pipeline health, and recent activity.",
  },
  operations: {
    title: "Operations & Orders",
    subtitle: "Verify manual UPI UTRs, assign partners, update quotes, and resolve inquiries.",
  },
  partners: {
    title: "Verified Partners",
    subtitle: "Onboard and verify service partners across Bengaluru and India hubs.",
  },
  ideas: {
    title: "Ideas Moderation",
    subtitle: "Feature trending startup ideas or remove off-topic submissions.",
  },
  members: {
    title: "Members & Tiers",
    subtitle: "Manage member directory and upgrade Community, Connect, or Powerhouse tiers.",
  },
  site: {
    title: "Site, Theme & UPI",
    subtitle: "Control Light/Dark theme, announcements, manual UPI details, and navigation pillars.",
  },
  audit: {
    title: "Audit Log",
    subtitle: "Security and operator change history across backend tables.",
  },
};

function AdminPanelPage() {
  const { user, loading } = useAuth();
  const { theme, toggle, setTheme } = useTheme();
  const queryClient = useQueryClient();
  const isAdmin = user?.app_metadata?.role === "admin";

  const [tab, setTab] = useState<AdminTabId>("overview");
  const [opsFocus, setOpsFocus] = useState<OpsFocus>("all");
  const [opsOpenInNav, setOpsOpenInNav] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const { data: siteSettings = DEFAULT_SITE_SETTINGS } = useQuery({
    queryKey: ["site_settings"],
    queryFn: fetchSiteSettings,
    initialData: DEFAULT_SITE_SETTINGS,
  });

  const [form, setForm] = useState<SiteSettingsRow>(DEFAULT_SITE_SETTINGS);
  const [savedBanner, setSavedBanner] = useState(false);

  const [opsSearch, setOpsSearch] = useState("");
  const [activeServiceReq, setActiveServiceReq] = useState<ServiceReqRow | null>(null);
  const [invoiceDrafts, setInvoiceDrafts] = useState<Record<string, string>>({});

  const [partnerName, setPartnerName] = useState("");
  const [partnerCity, setPartnerCity] = useState("Bengaluru");
  const [partnerEmail, setPartnerEmail] = useState("");
  const [partnerPhone, setPartnerPhone] = useState("");
  const [partnerCats, setPartnerCats] = useState("");

  useEffect(() => {
    setForm(siteSettings);
  }, [siteSettings]);

  const { data: adminData } = useQuery({
    queryKey: ["admin_overview"],
    queryFn: fetchAdminOverview,
    enabled: Boolean(user && isAdmin),
  });

  const { data: partners = [] } = useQuery({
    queryKey: ["admin_partners"],
    queryFn: fetchPartnersAdmin,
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

  const { data: auditLogs = [] } = useQuery({
    queryKey: ["admin_audit"],
    queryFn: fetchAuditLogAdmin,
    enabled: Boolean(user && isAdmin && tab === "audit"),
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

  const paymentMutation = useMutation({
    mutationFn: (payload: {
      table: "orders" | "membership_requests";
      id: string;
      status: string;
      invoiceUrl?: string;
    }) => adminUpdatePaymentRecord({ ...payload, actorId: user?.id ?? null }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin_overview"] }),
        queryClient.invalidateQueries({ queryKey: ["admin_profiles"] }),
      ]);
    },
  });

  const createPartnerMutation = useMutation({
    mutationFn: () =>
      adminCreatePartner({
        name: partnerName,
        city: partnerCity,
        contactEmail: partnerEmail,
        contactPhone: partnerPhone,
        categories: partnerCats
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
      }),
    onSuccess: async () => {
      setPartnerName("");
      setPartnerEmail("");
      setPartnerPhone("");
      setPartnerCats("");
      await queryClient.invalidateQueries({ queryKey: ["admin_partners"] });
    },
  });

  const togglePartnerMutation = useMutation({
    mutationFn: ({ id, verified }: { id: string; verified: boolean }) =>
      adminTogglePartnerVerified(id, verified),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin_partners"] });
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
      whatsapp_number: form.whatsapp_number,
      upi_id: form.upi_id,
      upi_payee_name: form.upi_payee_name,
      payment_instructions: form.payment_instructions,
      enable_network: form.enable_network,
      enable_marketplace: form.enable_marketplace,
      enable_services: form.enable_services,
      enable_tools: form.enable_tools,
      enable_membership: form.enable_membership,
    });
  }

  const qLower = opsSearch.trim().toLowerCase();

  const pendingOpsCount = adminData
    ? adminData.orders.filter((o) => o.status === "pending").length +
      adminData.membershipRequests.filter((m) => m.status === "pending").length +
      adminData.serviceRequests.filter((s) => s.status === "new").length +
      adminData.contacts.filter((c) => c.status === "new").length
    : 0;

  if (loading || !user || !isAdmin) {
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
                Sign in with an operator account (
                <span className="font-mono">app_metadata.role = "admin"</span>) to access site
                controls, theme settings, partners, and operations.
              </p>
              <Link
                to="/login"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
              >
                Log in <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-8 text-center">
              <ShieldAlert className="mx-auto h-10 w-10 text-coral" />
              <h1 className="mt-4 font-display text-2xl font-semibold">Admin Access Required</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                You are signed in as{" "}
                <span className="font-mono text-foreground">{user.email}</span>, which does not
                have operator admin privileges yet.
              </p>
              <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-left text-xs text-muted-foreground">
                <div>
                  User ID: <span className="font-mono text-foreground">{user.id}</span>
                </div>
                <div className="mt-1">
                  To grant admin access, set{" "}
                  <span className="font-mono text-foreground">
                    raw_app_meta_data = {'{"role":"admin"}'}
                  </span>{" "}
                  for this user in Supabase Auth.
                </div>
              </div>
              <Link
                to="/dashboard"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
              >
                Back to Member Dashboard
              </Link>
            </div>
          )}
        </main>
        <SiteFooter />
      </div>
    );
  }

  function selectTab(next: AdminTabId, focus?: OpsFocus) {
    setTab(next);
    if (focus) setOpsFocus(focus);
    setMobileNavOpen(false);
  }

  const primaryNav: { id: AdminTabId; label: string; icon: typeof LayoutDashboard; badge?: number }[] =
    [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "operations", label: "Operations", icon: Sliders, badge: pendingOpsCount || undefined },
      { id: "partners", label: "Partners", icon: Briefcase },
      { id: "ideas", label: "Ideas", icon: Lightbulb },
      { id: "members", label: "Members", icon: Users2 },
    ];

  const secondaryNav: { id: AdminTabId; label: string; icon: typeof Palette }[] = [
    { id: "site", label: "Site, Theme & UPI", icon: Palette },
    { id: "audit", label: "Audit Log", icon: FileText },
  ];

  const adminInitials = (user.email ?? "AD").slice(0, 2).toUpperCase();

  const renderSidebarInner = (isMobile = false) => {
    const compact = !isMobile && sidebarCollapsed;
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div>
          {/* Brand Header */}
          <div className={`flex items-center ${compact ? "justify-center" : "justify-between"} px-2 pb-5`}>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-electric text-sm font-bold text-white shadow-glow-soft">
                T
              </span>
              {!compact && (
                <div>
                  <div className="font-display text-sm font-bold tracking-tight text-foreground">
                    TechKnowHub
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-primary">
                    Admin Console
                  </div>
                </div>
              )}
            </Link>
            {isMobile && (
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Primary Navigation */}
          <nav className="space-y-1" aria-label="Admin navigation">
            {primaryNav.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              const isOps = item.id === "operations";
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (isOps && !compact) {
                        setOpsOpenInNav((o) => (tab === "operations" ? !o : true));
                        selectTab("operations", "all");
                      } else {
                        selectTab(item.id);
                      }
                    }}
                    title={compact ? item.label : undefined}
                    className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-card text-foreground shadow-card"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    } ${compact ? "justify-center px-2" : ""}`}
                  >
                    {active && (
                      <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-electric" />
                    )}
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : ""}`} />
                    {!compact && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge !== undefined && (
                          <span className="rounded-full bg-gradient-electric px-2 py-0.5 text-[10px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                        {isOps && (
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
                              opsOpenInNav ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </>
                    )}
                  </button>

                  {isOps && !compact && opsOpenInNav && (
                    <div className="mt-1 ml-6 space-y-0.5 border-l border-border pl-3">
                      {(
                        [
                          { id: "all", label: "All Queues" },
                          { id: "services", label: "Services", count: adminData?.serviceRequests.length },
                          { id: "orders", label: "UPI Orders", count: adminData?.orders.length },
                          { id: "memberships", label: "Memberships", count: adminData?.membershipRequests.length },
                          { id: "contacts", label: "Inquiries", count: adminData?.contacts.length },
                        ] as const
                      ).map((sub) => {
                        const subActive = tab === "operations" && opsFocus === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => selectTab("operations", sub.id)}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                              subActive
                                ? "font-semibold text-primary"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <span>{sub.label}</span>
                            {"count" in sub && sub.count !== undefined && (
                              <span className="rounded-full bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                                {sub.count}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="my-3 border-t border-border/70" />

            {secondaryNav.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  title={compact ? item.label : undefined}
                  className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-card text-foreground shadow-card"
                      : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  } ${compact ? "justify-center px-2" : ""}`}
                >
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-electric" />
                  )}
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : ""}`} />
                  {!compact && <span className="flex-1 text-left">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Status Card + Collapse Toggle */}
        <div className="space-y-3 pt-4">
          {!compact && (
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-electric text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <div className="text-xs font-semibold text-foreground">Ecosystem Live</div>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Theme is <span className="font-medium capitalize text-foreground">{form.default_theme}</span>.
                Manual UPI soft-launch is active.
              </p>
              <Link
                to="/"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-electric px-3 py-2 text-xs font-semibold text-white shadow-glow-soft"
              >
                View Live Site <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          )}

          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-card hover:text-foreground ${
                compact ? "justify-center" : ""
              }`}
            >
              {compact ? (
                <ChevronsRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronsLeft className="h-4 w-4" />
                  <span>Collapse sidebar</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-border bg-sidebar transition-all duration-200 lg:block ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">{renderSidebarInner(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 border-r border-border bg-sidebar shadow-elevated">
            {renderSidebarInner(true)}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col bg-surface">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground lg:hidden"
                aria-label="Open admin menu"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="relative w-full max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={opsSearch}
                  onChange={(e) => setOpsSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && tab !== "operations") {
                      setTab("operations");
                    }
                  }}
                  placeholder="Quick search requests, orders, UTR..."
                  className="h-9 w-full rounded-xl border border-border bg-surface pl-9 pr-3 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:bg-background"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggle}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:bg-accent"
                title="Toggle Light / Dark theme"
                aria-label="Toggle Light / Dark theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => selectTab("operations", "all")}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:bg-accent"
                title="Pending operations"
                aria-label="Pending operations"
              >
                <Bell className="h-4 w-4" />
                {pendingOpsCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">
                    {pendingOpsCount}
                  </span>
                )}
              </button>

              <div className="hidden items-center gap-2.5 rounded-xl border border-border bg-surface px-2.5 py-1 sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-electric text-[11px] font-bold text-white">
                  {adminInitials}
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-foreground">Admin</div>
                  <div className="max-w-[140px] truncate text-[10px] text-muted-foreground">
                    {user.email}
                  </div>
                </div>
              </div>

              <Link
                to="/dashboard"
                className="hidden items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-accent md:inline-flex"
              >
                Member View <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {TAB_TITLES[tab].title}
              </h1>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {TAB_TITLES[tab].subtitle}
              </p>
            </div>

            {tab !== "partners" && (
              <button
                type="button"
                onClick={() => selectTab("partners")}
                className="inline-flex items-center gap-1.5 self-start rounded-xl bg-gradient-electric px-4 py-2 text-xs font-semibold text-white shadow-glow-soft sm:self-auto"
              >
                <Plus className="h-3.5 w-3.5" /> Add Partner
              </button>
            )}
          </div>

          {tab === "overview" && (
            <AdminOverview
              siteSettings={siteSettings}
              contacts={adminData?.contacts ?? []}
              serviceRequests={adminData?.serviceRequests ?? []}
              membershipRequests={adminData?.membershipRequests ?? []}
              orders={adminData?.orders ?? []}
              partners={partners}
              ideasCount={ideas.length}
              memberProfiles={memberProfiles}
              onNavigate={(nextTab) => selectTab(nextTab)}
            />
          )}

          {tab === "site" && (
            <form onSubmit={handleSaveSite} className="grid gap-6 lg:grid-cols-2">
              <section className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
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
                              : "border-border bg-surface text-muted-foreground hover:text-foreground"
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
                    className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <ToggleRow
                  label="Maintenance Mode"
                  description="Shows maintenance screen to non-admin visitors while keeping /admin and /login accessible."
                  checked={form.maintenance_mode}
                  onChange={(v) => setForm((f) => ({ ...f, maintenance_mode: v }))}
                />
              </section>

              <section className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-2">
                  <Sliders className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-xl font-semibold">Site, UPI & Pillar Controls</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      Site Name
                    </span>
                    <input
                      value={form.site_name}
                      onChange={(e) => setForm((f) => ({ ...f, site_name: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      Contact Email
                    </span>
                    <input
                      type="email"
                      value={form.contact_email}
                      onChange={(e) => setForm((f) => ({ ...f, contact_email: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      HQ / Support City
                    </span>
                    <input
                      value={form.support_city}
                      onChange={(e) => setForm((f) => ({ ...f, support_city: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      WhatsApp Support Number
                    </span>
                    <input
                      value={form.whatsapp_number}
                      onChange={(e) => setForm((f) => ({ ...f, whatsapp_number: e.target.value }))}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      UPI ID (for Manual Checkout)
                    </span>
                    <input
                      value={form.upi_id}
                      onChange={(e) => setForm((f) => ({ ...f, upi_id: e.target.value }))}
                      placeholder="techknowhub@upi"
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">
                      UPI Payee Name
                    </span>
                    <input
                      value={form.upi_payee_name}
                      onChange={(e) => setForm((f) => ({ ...f, upi_payee_name: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-muted-foreground">
                    Payment Instructions
                  </span>
                  <input
                    value={form.payment_instructions}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, payment_instructions: e.target.value }))
                    }
                    className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-muted-foreground">
                    Footer Tagline
                  </span>
                  <input
                    value={form.tagline}
                    onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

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
                        className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm"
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
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card p-1">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "services", label: `Services (${adminData.serviceRequests.length})` },
                      { id: "orders", label: `Orders (${adminData.orders.length})` },
                      {
                        id: "memberships",
                        label: `Memberships (${adminData.membershipRequests.length})`,
                      },
                      { id: "contacts", label: `Inquiries (${adminData.contacts.length})` },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setOpsFocus(pill.id)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                        opsFocus === pill.id
                          ? "bg-gradient-electric text-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {(opsFocus === "all" || opsFocus === "services") && (
                  <section className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
                    <h2 className="font-display text-lg font-semibold">
                      Service Requests ({adminData.serviceRequests.length})
                    </h2>
                    {adminData.serviceRequests
                      .filter(
                        (sr) =>
                          !qLower ||
                          `${sr.service_name} ${sr.name} ${sr.email} ${sr.partner_name ?? ""}`
                            .toLowerCase()
                            .includes(qLower),
                      )
                      .map((sr) => (
                        <div
                          key={sr.id}
                          className="rounded-2xl border border-border bg-surface p-4 text-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="truncate font-semibold">{sr.service_name}</div>
                              <div className="truncate text-xs text-muted-foreground">
                                {sr.name} · {sr.email}
                              </div>
                              {sr.partner_name && (
                                <div className="mt-1 text-xs text-primary">
                                  Partner: {sr.partner_name}
                                  {sr.quoted_amount ? ` · ₹${sr.quoted_amount}` : ""}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 label-mono text-primary">
                                {sr.status}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveServiceReq(sr)}
                                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium hover:bg-accent"
                              >
                                Manage
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </section>
                )}

                {(opsFocus === "all" || opsFocus === "contacts") && (
                  <section className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
                    <h2 className="font-display text-lg font-semibold">
                      Contact Submissions ({adminData.contacts.length})
                    </h2>
                    {adminData.contacts
                      .filter(
                        (cs) =>
                          !qLower ||
                          `${cs.topic} ${cs.name} ${cs.email} ${cs.message}`
                            .toLowerCase()
                            .includes(qLower),
                      )
                      .map((cs) => (
                        <div
                          key={cs.id}
                          className="rounded-2xl border border-border bg-surface p-4 text-sm"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="truncate font-semibold">
                                {cs.topic} — {cs.name}
                              </div>
                              <div className="truncate text-xs text-muted-foreground">
                                {cs.email}
                              </div>
                            </div>
                            <select
                              value={cs.status}
                              onChange={(e) =>
                                statusMutation.mutate({
                                  table: "contact_submissions",
                                  id: cs.id,
                                  status: e.target.value,
                                })
                              }
                              className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                            >
                              {["new", "in_review", "resolved"].map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                          <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                            {cs.message}
                          </p>
                        </div>
                      ))}
                  </section>
                )}

                {(opsFocus === "all" || opsFocus === "memberships") && (
                  <section className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
                    <h2 className="font-display text-lg font-semibold">
                      Membership Requests ({adminData.membershipRequests.length})
                    </h2>
                    {adminData.membershipRequests
                      .filter(
                        (mr) =>
                          !qLower ||
                          `${mr.requested_tier} ${mr.payment_reference ?? ""}`
                            .toLowerCase()
                            .includes(qLower),
                      )
                      .map((mr) => (
                        <div
                          key={mr.id}
                          className="space-y-2 rounded-2xl border border-border bg-surface p-4 text-sm"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="font-semibold">
                                {mr.requested_tier} ({mr.billing_cycle}) — ₹{mr.amount}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                UTR:{" "}
                                <span className="font-mono">
                                  {mr.payment_reference || "Not submitted"}
                                </span>
                              </div>
                            </div>
                            <select
                              value={mr.status}
                              onChange={(e) =>
                                paymentMutation.mutate({
                                  table: "membership_requests",
                                  id: mr.id,
                                  status: e.target.value,
                                  invoiceUrl: invoiceDrafts[mr.id] ?? mr.invoice_url ?? "",
                                })
                              }
                              className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                            >
                              {["pending", "active", "cancelled"].map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <input
                              value={invoiceDrafts[mr.id] ?? mr.invoice_url ?? ""}
                              onChange={(e) =>
                                setInvoiceDrafts((d) => ({ ...d, [mr.id]: e.target.value }))
                              }
                              placeholder="Invoice URL (optional)"
                              className="flex-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                paymentMutation.mutate({
                                  table: "membership_requests",
                                  id: mr.id,
                                  status: mr.status,
                                  invoiceUrl: invoiceDrafts[mr.id] ?? mr.invoice_url ?? "",
                                })
                              }
                              className="rounded-lg border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent"
                            >
                              Save link
                            </button>
                          </div>
                        </div>
                      ))}
                  </section>
                )}

                {(opsFocus === "all" || opsFocus === "orders") && (
                  <section className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
                    <h2 className="font-display text-lg font-semibold">
                      Marketplace Orders ({adminData.orders.length})
                    </h2>
                    {adminData.orders
                      .filter(
                        (ord) =>
                          !qLower ||
                          `${ord.id} ${ord.payment_reference ?? ""}`
                            .toLowerCase()
                            .includes(qLower),
                      )
                      .map((ord) => (
                        <div
                          key={ord.id}
                          className="space-y-2 rounded-2xl border border-border bg-surface p-4 text-sm"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="font-semibold">₹{ord.total_amount}</div>
                              <div className="text-xs text-muted-foreground">
                                UTR:{" "}
                                <span className="font-mono">
                                  {ord.payment_reference || "Not submitted"}
                                </span>
                              </div>
                            </div>
                            <select
                              value={ord.status}
                              onChange={(e) =>
                                paymentMutation.mutate({
                                  table: "orders",
                                  id: ord.id,
                                  status: e.target.value,
                                  invoiceUrl: invoiceDrafts[ord.id] ?? ord.invoice_url ?? "",
                                })
                              }
                              className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                            >
                              {["pending", "paid", "fulfilled", "cancelled"].map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <input
                              value={invoiceDrafts[ord.id] ?? ord.invoice_url ?? ""}
                              onChange={(e) =>
                                setInvoiceDrafts((d) => ({ ...d, [ord.id]: e.target.value }))
                              }
                              placeholder="Invoice URL (optional)"
                              className="flex-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                paymentMutation.mutate({
                                  table: "orders",
                                  id: ord.id,
                                  status: ord.status,
                                  invoiceUrl: invoiceDrafts[ord.id] ?? ord.invoice_url ?? "",
                                })
                              }
                              className="rounded-lg border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent"
                            >
                              Save link
                            </button>
                          </div>
                        </div>
                      ))}
                  </section>
                )}
              </div>
            </div>
          )}

          {tab === "partners" && (
            <div className="grid gap-6 lg:grid-cols-5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createPartnerMutation.mutate();
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-2"
              >
                <div className="flex items-center gap-2">
                  <Plus className="h-4 w-4 text-primary" />
                  <h2 className="font-display text-lg font-semibold">Add Verified Partner</h2>
                </div>
                <input
                  required
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="Partner company / agency name"
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    value={partnerCity}
                    onChange={(e) => setPartnerCity(e.target.value)}
                    placeholder="City (Bengaluru)"
                    className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-sm"
                  />
                  <input
                    value={partnerPhone}
                    onChange={(e) => setPartnerPhone(e.target.value)}
                    placeholder="Phone (optional)"
                    className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  type="email"
                  value={partnerEmail}
                  onChange={(e) => setPartnerEmail(e.target.value)}
                  placeholder="Partner contact email"
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-sm"
                />
                <input
                  value={partnerCats}
                  onChange={(e) => setPartnerCats(e.target.value)}
                  placeholder="Categories (comma-separated)"
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={createPartnerMutation.isPending}
                  className="w-full rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
                >
                  {createPartnerMutation.isPending ? "Adding..." : "Add Partner"}
                </button>
              </form>

              <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-3">
                <h2 className="font-display text-lg font-semibold">
                  Ecosystem Partners ({partners.length})
                </h2>
                {partners.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="font-display text-base font-semibold">{p.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {p.city} · {p.contact_email}
                      </div>
                      {p.categories.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {p.categories.map((c) => (
                            <span
                              key={c}
                              className="rounded-full bg-card px-2 py-0.5 text-[11px] text-muted-foreground"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        togglePartnerMutation.mutate({ id: p.id, verified: !p.verified })
                      }
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        p.verified
                          ? "bg-growth/15 text-growth"
                          : "border border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {p.verified ? "Verified ✓" : "Unverified"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "ideas" && (
            <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-semibold">
                Ideas Moderation ({ideas.length})
              </h2>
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
                            : "border border-border bg-card text-muted-foreground"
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
            <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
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
                    className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium"
                  >
                    <option value="Community">Community</option>
                    <option value="Connect">Connect</option>
                    <option value="Powerhouse">Powerhouse</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {tab === "audit" && (
            <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-semibold">Recent Admin Audit Log</h2>
              {auditLogs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
                  No audit entries recorded yet.
                </div>
              ) : (
                auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface px-5 py-3.5 text-xs"
                  >
                    <div>
                      <span className="font-mono font-semibold text-primary">{log.action}</span>
                      <span className="ml-2 text-muted-foreground">
                        {log.target_table} · {log.target_id}
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      {new Date(log.created_at).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {activeServiceReq && (
        <ServiceRequestModal
          req={activeServiceReq}
          partners={partners}
          actorId={user?.id ?? null}
          onClose={() => setActiveServiceReq(null)}
        />
      )}
    </div>
  );
}

function ServiceRequestModal({
  req,
  partners,
  actorId,
  onClose,
}: {
  req: ServiceReqRow;
  partners: Database["public"]["Tables"]["partners"]["Row"][];
  actorId: string | null;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState(req.status);
  const [partnerId, setPartnerId] = useState(req.partner_id ?? "");
  const [quotedAmount, setQuotedAmount] = useState(
    req.quoted_amount ? String(req.quoted_amount) : "",
  );
  const [internalNotes, setInternalNotes] = useState(req.internal_notes ?? "");
  const [timelineNote, setTimelineNote] = useState("");

  const mutation = useMutation({
    mutationFn: () => {
      const selectedPartner = partners.find((p) => p.id === partnerId) ?? null;
      return adminUpdateServiceRequest({
        id: req.id,
        status,
        partnerId: selectedPartner?.id ?? null,
        partnerName: selectedPartner?.name ?? null,
        quotedAmount: quotedAmount ? Number(quotedAmount) : null,
        internalNotes,
        timelineNote,
        actorId,
        actorLabel: "TechKnowHub Ops",
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin_overview"] });
      onClose();
    },
  });

  return (
    <Modal onClose={onClose} size="lg" className="p-6 sm:p-8" ariaLabel={req.service_name}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="label-mono text-primary">Service Request</span>
          <h2 className="mt-1 font-display text-2xl font-semibold">{req.service_name}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {req.name} · {req.email} {req.phone ? `· ${req.phone}` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-muted-foreground hover:bg-accent"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {req.notes && (
        <div className="mt-4 rounded-2xl border border-border bg-surface p-4 text-sm text-foreground/90">
          {req.notes}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
        className="mt-5 space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            >
              {SERVICE_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">
              Assign Partner
            </span>
            <select
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            >
              <option value="">In-house Team / Unassigned</option>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.city})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">
              Quoted Amount (₹)
            </span>
            <input
              type="number"
              min={0}
              value={quotedAmount}
              onChange={(e) => setQuotedAmount(e.target.value)}
              placeholder="e.g. 14999"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">
              Founder Timeline Note
            </span>
            <input
              value={timelineNote}
              onChange={(e) => setTimelineNote(e.target.value)}
              placeholder="Visible to founder in Dashboard"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">
            Internal Ops Notes
          </span>
          <textarea
            rows={2}
            value={internalNotes}
            onChange={(e) => setInternalNotes(e.target.value)}
            placeholder="Private notes for TechKnowHub ops..."
            className="w-full resize-none rounded-xl border border-border bg-surface px-3 py-2 text-sm"
          />
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-4 py-2 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="rounded-full bg-gradient-electric px-5 py-2 text-sm font-semibold text-white shadow-glow-soft disabled:opacity-60"
          >
            {mutation.isPending ? "Saving..." : "Save & Log Event"}
          </button>
        </div>
      </form>
    </Modal>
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
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-4">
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
