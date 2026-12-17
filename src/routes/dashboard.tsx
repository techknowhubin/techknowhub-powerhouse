import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Check,
  ExternalLink,
  Layers,
  Lightbulb,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Users2,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MemberCard } from "@/components/member-card";
import { ServiceThread } from "@/components/service-thread";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/auth-context";
import { FEATURES } from "@/config/features";
import {
  adminUpdateStatus,
  fetchAdminOverview,
  fetchIdeas,
  fetchServiceEvents,
  fetchTools,
  fetchUserContactSubmissions,
  fetchUserIntroRequests,
  fetchUserMembershipRequests,
  fetchUserOrders,
  fetchUserSavedTools,
  fetchUserServiceRequests,
  fetchUserVenueCheckins,
  fetchVenues,
  founderRespondServiceRequest,
  submitMembershipPaymentRef,
  submitOrderPaymentRef,
  toggleSavedTool,
  toggleVenueCheckin,
  updateIntroRequestStatus,
  updateUserProfile,
} from "@/lib/supabase/queries";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — TechKnowHub" },
      { name: "description", content: "Manage your TechKnowHub Member ID, ideas, intros, orders, service requests, and saved tools." },
    ],
  }),
  component: DashboardPage,
});

type TabKey = "overview" | "network" | "orders" | "services" | "stack" | "admin";

const OPEN_TO_OPTIONS = ["Co-founder", "Investing", "Mentoring", "Hiring", "Open to work"] as const;

function DashboardPage() {
  const { user, profile, loading, refreshProfile } = useAuth();
  const { settings } = useTheme();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TabKey>("overview");
  const isAdmin = user?.app_metadata?.role === "admin";
  const [utrDrafts, setUtrDrafts] = useState<Record<string, string>>({});
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const orderUtrMutation = useMutation({
    mutationFn: ({ id, ref }: { id: string; ref: string }) => submitOrderPaymentRef(id, ref),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["orders", user?.id] });
    },
  });

  const membershipUtrMutation = useMutation({
    mutationFn: ({ id, ref }: { id: string; ref: string }) => submitMembershipPaymentRef(id, ref),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["membership_requests", user?.id] });
    },
  });

  // Profile form state
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [bio, setBio] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [openTo, setOpenTo] = useState<string[]>([]);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
      setRole(profile.role || "Founder");
      setCity(profile.city && profile.city.toLowerCase() !== "hyderabad" ? profile.city : "Bengaluru");
      setBio(profile.bio || "");
      setSkillsText((profile.skills || []).join(", "));
      setOpenTo(profile.open_to || []);
    }
  }, [profile]);

  const { data: allIdeas = [] } = useQuery({
    queryKey: ["ideas"],
    queryFn: fetchIdeas,
    enabled: Boolean(user),
  });

  const { data: introData = { sent: [], received: [] } } = useQuery({
    queryKey: ["intro_requests", user?.id, profile?.member_id],
    queryFn: () => fetchUserIntroRequests(user!.id, profile?.member_id),
    enabled: Boolean(user?.id),
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: () => fetchUserOrders(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: membershipReqs = [] } = useQuery({
    queryKey: ["membership_requests", user?.id],
    queryFn: () => fetchUserMembershipRequests(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: serviceReqs = [] } = useQuery({
    queryKey: ["service_requests", user?.id],
    queryFn: () => fetchUserServiceRequests(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: contactSubs = [] } = useQuery({
    queryKey: ["contact_submissions", user?.id],
    queryFn: () => fetchUserContactSubmissions(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: checkinSlugs = [] } = useQuery({
    queryKey: ["venue_checkins", user?.id],
    queryFn: () => fetchUserVenueCheckins(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: allVenues = [] } = useQuery({
    queryKey: ["venues"],
    queryFn: fetchVenues,
    enabled: Boolean(user),
  });

  const { data: savedToolSlugs = [] } = useQuery({
    queryKey: ["saved_tools", user?.id],
    queryFn: () => fetchUserSavedTools(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: allTools = [] } = useQuery({
    queryKey: ["tools"],
    queryFn: fetchTools,
    enabled: Boolean(user),
  });

  const { data: adminData } = useQuery({
    queryKey: ["admin_overview"],
    queryFn: fetchAdminOverview,
    enabled: Boolean(user && isAdmin),
  });

  const profileMutation = useMutation({
    mutationFn: () =>
      updateUserProfile(user!.id, {
        full_name: fullName.trim(),
        role: role.trim() || "Founder",
        city,
        bio: bio.trim(),
        skills: skillsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        open_to: openTo,
      }),
    onSuccess: async () => {
      await refreshProfile();
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 3000);
    },
  });

  const introStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "accepted" | "declined" }) =>
      updateIntroRequestStatus(id, status),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["intro_requests", user?.id, profile?.member_id],
      });
    },
  });

  const checkoutVenueMutation = useMutation({
    mutationFn: (slug: string) => toggleVenueCheckin(user!.id, slug, true),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["venue_checkins", user?.id] });
    },
  });

  const removeToolMutation = useMutation({
    mutationFn: (slug: string) => toggleSavedTool(user!.id, slug, true),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["saved_tools", user?.id] });
    },
  });

  const adminStatusMutation = useMutation({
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

  const myIdeas = allIdeas.filter((i) => i.authorId === user?.id);
  const activeVenues = allVenues.filter((v) => checkinSlugs.includes(v.slug));
  const savedTools = allTools.filter((t) => savedToolSlugs.includes(t.slug));

  function handleProfileSubmit(e: FormEvent) {
    e.preventDefault();
    profileMutation.mutate();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto min-h-[75vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="rounded-3xl border border-border bg-surface p-10 text-center text-sm text-muted-foreground">
            Loading your workspace...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-border bg-surface p-10 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Sign in to open your Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Track your service requests, view status updates from our Bengaluru team, and manage your profile.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
              >
                Log in <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
              >
                Join Now
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="label-mono text-primary">Ecosystem Workspace</span>
                <h1 className="mt-1 font-display text-3xl font-semibold text-foreground">
                  Welcome back, {profile?.full_name || user.email?.split("@")[0]}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Member ID:{" "}
                  <span className="font-mono font-medium text-foreground">
                    {profile?.member_id ?? "Pending"}
                  </span>{" "}
                  · {profile?.tier ?? "Community"} Tier
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {FEATURES.network && (
                  <Link
                    to="/network"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold hover:bg-accent"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-primary" /> Ideas Hub
                  </Link>
                )}
                {FEATURES.marketplace && (
                  <Link
                    to="/marketplace"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-electric px-4 py-2 text-xs font-semibold text-white shadow-glow-soft"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Marketplace
                  </Link>
                )}
                {FEATURES.services && (
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-electric px-4 py-2 text-xs font-semibold text-white shadow-glow-soft"
                  >
                    <Briefcase className="h-3.5 w-3.5" /> Request a service
                  </Link>
                )}
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.network && <KpiCard icon={Lightbulb} label="My Ideas" value={myIdeas.length} />}
              {FEATURES.network && (
                <KpiCard
                  icon={Users2}
                  label="Intros"
                  value={introData.received.length + introData.sent.length}
                />
              )}
              {(FEATURES.marketplace || FEATURES.cart) && (
                <KpiCard icon={ShoppingBag} label="Orders" value={orders.length} />
              )}
              {FEATURES.services && (
                <KpiCard icon={Briefcase} label="Service Requests" value={serviceReqs.length} />
              )}
              {FEATURES.tools && (
                <KpiCard icon={Bookmark} label="Saved Tools" value={savedTools.length} />
              )}
              <div className="rounded-3xl border border-border bg-surface p-5 sm:col-span-1 lg:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="label-mono text-muted-foreground">Latest request status</span>
                  {serviceReqs[0] && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {serviceReqs[0].status}
                    </span>
                  )}
                </div>
                <div className="mt-2 font-display text-lg font-semibold text-foreground">
                  {serviceReqs[0] ? serviceReqs[0].service_name : "No service requests yet"}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {serviceReqs[0] ? (
                    <button
                      type="button"
                      onClick={() => setTab("services")}
                      className="font-semibold text-primary hover:underline"
                    >
                      View request details &amp; messages →
                    </button>
                  ) : (
                    <Link to="/services" className="font-semibold text-primary hover:underline">
                      Browse 27 services in Bengaluru →
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-3">
              {(
                [
                  { id: "overview" as const, label: "Overview", icon: UserCheck, visible: true },
                  { id: "services" as const, label: "My service requests", icon: Briefcase, visible: FEATURES.services },
                  { id: "network" as const, label: "Network & Intros", icon: Users2, visible: FEATURES.network },
                  {
                    id: "orders" as const,
                    label: "Marketplace & Plans",
                    icon: ShoppingBag,
                    visible: FEATURES.marketplace || FEATURES.cart || FEATURES.membership,
                  },
                  {
                    id: "stack" as const,
                    label: "Venues & Stack",
                    icon: Layers,
                    visible: FEATURES.venues || FEATURES.tools,
                  },
                  ...(isAdmin && (FEATURES.network || FEATURES.marketplace)
                    ? [{ id: "admin" as const, label: "Operator Admin", icon: ShieldCheck, visible: true }]
                    : []),
                ]
              )
                .filter((t) => t.visible)
                .map((t) => {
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

            {/* Tab Panels */}
            {tab === "overview" && (
              <div className="grid gap-8 lg:grid-cols-5">
                <div className="flex flex-col items-center justify-start rounded-3xl border border-border bg-surface p-6 lg:col-span-2">
                  <span className="label-mono mb-4 text-primary">Your Digital Member Card</span>
                  <MemberCard
                    name={profile?.full_name || "TechKnowHub Member"}
                    role={profile?.role || "Founder"}
                    memberId={profile?.member_id || "TKH-KA-BLR-00000"}
                    city={profile?.city || "Bengaluru"}
                    tier={(profile?.tier as "Community" | "Connect" | "Powerhouse") || "Community"}
                  />
                  {FEATURES.membership && (
                    <Link
                      to="/membership"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      Manage membership tier <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <form
                  onSubmit={handleProfileSubmit}
                  className="space-y-4 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-3"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-semibold">Edit Member Profile</h2>
                    {profileSaved && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-growth/15 px-3 py-1 text-xs font-medium text-growth">
                        <Check className="h-3.5 w-3.5" /> Saved
                      </span>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Full name</span>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Role / Venture</span>
                      <input
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">City</span>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      >
                        {["Bengaluru", "Hyderabad", "Vijayawada", "Visakhapatnam", "Chennai", "Mumbai"].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted-foreground">Skills (comma-separated)</span>
                      <input
                        value={skillsText}
                        onChange={(e) => setSkillsText(e.target.value)}
                        placeholder="SaaS, GTM, Product"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Open to</span>
                    <div className="flex flex-wrap gap-2">
                      {OPEN_TO_OPTIONS.map((tag) => {
                        const active = openTo.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setOpenTo((prev) =>
                                active ? prev.filter((x) => x !== tag) : [...prev, tag],
                              )
                            }
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                              active
                                ? "bg-growth text-growth-foreground"
                                : "border border-border bg-background text-muted-foreground"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-muted-foreground">Short bio</span>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="What are you building or looking for?"
                      className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={profileMutation.isPending}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-2.5 text-sm font-semibold text-white shadow-glow-soft disabled:opacity-60"
                  >
                    {profileMutation.isPending ? "Saving..." : "Save profile"}
                  </button>
                </form>
              </div>
            )}

            {tab === "network" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Incoming Intro Requests</h2>
                  {introData.received.length === 0 ? (
                    <EmptyBox text="No incoming intro requests yet." />
                  ) : (
                    introData.received.map((req) => (
                      <div key={req.id} className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="label-mono text-primary">{req.request_type}</span>
                            <h3 className="font-semibold text-foreground">
                              {req.sender_name}{" "}
                              <span className="font-mono text-xs text-muted-foreground">
                                ({req.sender_member_id})
                              </span>
                            </h3>
                          </div>
                          <StatusPill status={req.status} />
                        </div>
                        {req.idea_title && (
                          <p className="mt-1 text-xs text-muted-foreground">Re: {req.idea_title}</p>
                        )}
                        <p className="mt-2 text-sm text-foreground/90">{req.message}</p>
                        {req.status === "pending" && (
                          <div className="mt-4 flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                introStatusMutation.mutate({ id: req.id, status: "accepted" })
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-growth px-3.5 py-1.5 text-xs font-semibold text-growth-foreground"
                            >
                              <Check className="h-3.5 w-3.5" /> Accept
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                introStatusMutation.mutate({ id: req.id, status: "declined" })
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium"
                            >
                              <X className="h-3.5 w-3.5" /> Decline
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}

                  <h2 className="pt-4 font-display text-xl font-semibold">Sent Intro Requests</h2>
                  {introData.sent.length === 0 ? (
                    <EmptyBox text="You haven't sent any intro requests yet." />
                  ) : (
                    introData.sent.map((req) => (
                      <div key={req.id} className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="label-mono text-primary">{req.request_type}</span>
                            <h3 className="font-semibold text-foreground">To {req.recipient_name}</h3>
                          </div>
                          <StatusPill status={req.status} />
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{req.message}</p>
                      </div>
                    ))
                  )}
                </section>

                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-semibold">My Posted Ideas</h2>
                    <Link
                      to="/network"
                      className="rounded-full bg-gradient-electric px-4 py-1.5 text-xs font-semibold text-white"
                    >
                      Post new idea
                    </Link>
                  </div>
                  {myIdeas.length === 0 ? (
                    <EmptyBox text="You haven't posted any ideas yet. Share one in the Ideas Hub!" />
                  ) : (
                    myIdeas.map((idea) => (
                      <div key={idea.slug} className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="label-mono text-primary">{idea.type.replace("-", " ")}</span>
                          <span>{idea.stage} · {idea.city}</span>
                        </div>
                        <h3 className="mt-2 font-display text-base font-semibold">{idea.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{idea.summary}</p>
                        <div className="mt-3 text-xs font-medium text-growth">
                          {idea.interested} members interested
                        </div>
                      </div>
                    ))
                  )}
                </section>
              </div>
            )}

            {tab === "orders" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Marketplace Orders</h2>
                  <p className="text-xs text-muted-foreground">
                    Digital asset downloads will connect directly to your Cloudflare R2 storage bucket once configured.
                  </p>
                  {orders.length === 0 ? (
                    <EmptyBox text="No marketplace orders yet." />
                  ) : (
                    orders.map((order) => (
                      <div key={order.id} className="space-y-3 rounded-2xl border border-border bg-surface p-5 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-muted-foreground">{order.id}</span>
                          <div className="flex items-center gap-2">
                            <StatusPill status={order.status} />
                            <span className="font-display font-semibold">₹{order.total_amount}</span>
                          </div>
                        </div>
                        <ul className="space-y-1 text-xs text-muted-foreground">
                          {order.order_items.map((oi) => (
                            <li key={oi.id}>
                              {oi.title} × {oi.quantity} — ₹{oi.unit_price * oi.quantity}
                            </li>
                          ))}
                        </ul>
                        {order.status === "pending" && order.total_amount > 0 && (
                          <div className="rounded-xl border border-border bg-background p-3 text-xs">
                            {settings.upi_id && (
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span>UPI: <strong className="font-mono">{settings.upi_id}</strong></span>
                                <a
                                  href={`upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=${encodeURIComponent(settings.upi_payee_name)}&am=${order.total_amount}&cu=INR&tn=${encodeURIComponent(`TKH-${order.id.slice(0, 8)}`)}`}
                                  className="rounded-full bg-gradient-electric px-2.5 py-0.5 font-semibold text-white"
                                >
                                  Pay via UPI
                                </a>
                              </div>
                            )}
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                const ref = utrDrafts[order.id] ?? order.payment_reference ?? "";
                                if (ref.trim()) orderUtrMutation.mutate({ id: order.id, ref });
                              }}
                              className="flex gap-2"
                            >
                              <input
                                value={utrDrafts[order.id] ?? order.payment_reference ?? ""}
                                onChange={(e) => setUtrDrafts((d) => ({ ...d, [order.id]: e.target.value }))}
                                placeholder="Enter UPI UTR / reference"
                                className="flex-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs"
                              />
                              <button type="submit" className="rounded-lg bg-foreground px-3 py-1 text-xs font-semibold text-background">
                                {order.payment_reference ? "Update" : "Submit UTR"}
                              </button>
                            </form>
                          </div>
                        )}
                        {order.invoice_url && (
                          <a href={order.invoice_url} target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-semibold text-primary hover:underline">
                            View Invoice →
                          </a>
                        )}
                      </div>
                    ))
                  )}
                </section>

                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Membership Upgrade Requests</h2>
                  {membershipReqs.length === 0 ? (
                    <EmptyBox text="No tier upgrade requests submitted." />
                  ) : (
                    membershipReqs.map((mr) => (
                      <div key={mr.id} className="space-y-3 rounded-2xl border border-border bg-surface p-5 text-sm">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-display font-semibold">{mr.requested_tier} Tier</div>
                            <div className="text-xs text-muted-foreground">
                              {mr.billing_cycle} · ₹{mr.amount}
                            </div>
                          </div>
                          <StatusPill status={mr.status} />
                        </div>
                        {mr.status === "pending" && mr.amount > 0 && (
                          <div className="rounded-xl border border-border bg-background p-3 text-xs">
                            {settings.upi_id && (
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span>UPI: <strong className="font-mono">{settings.upi_id}</strong></span>
                                <a
                                  href={`upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=${encodeURIComponent(settings.upi_payee_name)}&am=${mr.amount}&cu=INR&tn=${encodeURIComponent(`TKH-${mr.requested_tier}`)}`}
                                  className="rounded-full bg-gradient-electric px-2.5 py-0.5 font-semibold text-white"
                                >
                                  Pay via UPI
                                </a>
                              </div>
                            )}
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                const ref = utrDrafts[mr.id] ?? mr.payment_reference ?? "";
                                if (ref.trim()) membershipUtrMutation.mutate({ id: mr.id, ref });
                              }}
                              className="flex gap-2"
                            >
                              <input
                                value={utrDrafts[mr.id] ?? mr.payment_reference ?? ""}
                                onChange={(e) => setUtrDrafts((d) => ({ ...d, [mr.id]: e.target.value }))}
                                placeholder="Enter UPI UTR / reference"
                                className="flex-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs"
                              />
                              <button type="submit" className="rounded-lg bg-foreground px-3 py-1 text-xs font-semibold text-background">
                                {mr.payment_reference ? "Update" : "Submit UTR"}
                              </button>
                            </form>
                          </div>
                        )}
                        {mr.invoice_url && (
                          <a href={mr.invoice_url} target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-semibold text-primary hover:underline">
                            View Invoice →
                          </a>
                        )}
                      </div>
                    ))
                  )}
                </section>
              </div>
            )}

            {tab === "services" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Eco Solutions Service Enquiries</h2>
                  {serviceReqs.length === 0 ? (
                    <EmptyBox text="No service enquiries yet. Browse Eco Solutions to request a consultation." />
                  ) : (
                    serviceReqs.map((sr) => (
                      <div key={sr.id} className="rounded-2xl border border-border bg-surface p-5 text-sm">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display font-semibold">{sr.service_name}</h3>
                            {sr.partner_name && (
                              <div className="mt-0.5 text-xs text-primary">
                                Assigned Partner: {sr.partner_name}
                                {sr.quoted_amount ? ` · Quote: ₹${sr.quoted_amount}` : ""}
                              </div>
                            )}
                          </div>
                          <StatusPill status={sr.status} />
                        </div>
                        {sr.notes && <p className="mt-2 text-xs text-muted-foreground">{sr.notes}</p>}
                        {sr.status === "quoted" && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={async () => {
                                await founderRespondServiceRequest({
                                  requestId: sr.id,
                                  action: "accept_quote",
                                });
                                await queryClient.invalidateQueries({
                                  queryKey: ["service_requests", user?.id],
                                });
                              }}
                              className="rounded-full bg-gradient-electric px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow-soft"
                            >
                              Accept Quote (Direct Partner Invoice)
                            </button>
                          </div>
                        )}
                        {(sr.status === "in_review" || sr.status === "delivered") && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={async () => {
                                await founderRespondServiceRequest({
                                  requestId: sr.id,
                                  action: "approve_delivery",
                                });
                                await queryClient.invalidateQueries({
                                  queryKey: ["service_requests", user?.id],
                                });
                              }}
                              className="rounded-full bg-growth px-3.5 py-1.5 text-xs font-semibold text-growth-foreground"
                            >
                              Approve Delivery
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await founderRespondServiceRequest({
                                  requestId: sr.id,
                                  action: "request_revision",
                                });
                                await queryClient.invalidateQueries({
                                  queryKey: ["service_requests", user?.id],
                                });
                              }}
                              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold hover:bg-accent"
                            >
                              Request Revision
                            </button>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedServiceId((cur) => (cur === sr.id ? null : sr.id))
                          }
                          className="mt-3 text-xs font-semibold text-primary hover:underline"
                        >
                          {expandedServiceId === sr.id ? "Hide timeline & messages" : "View timeline & messages"}
                        </button>
                        {expandedServiceId === sr.id && (
                          <>
                            <ServiceTimeline serviceRequestId={sr.id} />
                            {user && (
                              <ServiceThread
                                serviceRequestId={sr.id}
                                userId={user.id}
                                senderRole="founder"
                                senderName={profile?.full_name || sr.name || "Founder"}
                              />
                            )}
                          </>
                        )}
                      </div>
                    ))
                  )}
                </section>

                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Contact Inquiries</h2>
                  {contactSubs.length === 0 ? (
                    <EmptyBox text="No contact messages sent." />
                  ) : (
                    contactSubs.map((cs) => (
                      <div key={cs.id} className="rounded-2xl border border-border bg-surface p-5 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="label-mono text-primary">{cs.topic}</span>
                          <StatusPill status={cs.status} />
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">{cs.message}</p>
                      </div>
                    ))
                  )}
                </section>
              </div>
            )}

            {tab === "stack" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Active Venue Check-ins</h2>
                  {activeVenues.length === 0 ? (
                    <EmptyBox text="You're not checked in at any partner venue right now." />
                  ) : (
                    activeVenues.map((v) => (
                      <div key={v.slug} className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5 text-primary" /> {v.city} · {v.neighborhood}
                          </div>
                          <h3 className="mt-1 font-display font-semibold">{v.name}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkoutVenueMutation.mutate(v.slug)}
                          className="rounded-full border border-border px-4 py-1.5 text-xs font-medium hover:bg-accent"
                        >
                          Check out
                        </button>
                      </div>
                    ))
                  )}
                </section>

                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold">Saved Tools Stack</h2>
                  {savedTools.length === 0 ? (
                    <EmptyBox text="No tools saved yet. Bookmark tools in the Tools Directory." />
                  ) : (
                    savedTools.map((t) => (
                      <div key={t.slug} className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
                        <div>
                          <span className="label-mono text-primary">{t.category}</span>
                          <h3 className="font-display font-semibold">{t.name}</h3>
                          <p className="text-xs text-muted-foreground">{t.pricingDetail}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-gradient-electric px-3.5 py-1.5 text-xs font-semibold text-white"
                          >
                            Open <ExternalLink className="h-3 w-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() => removeToolMutation.mutate(t.slug)}
                            className="rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-accent"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </section>
              </div>
            )}

            {tab === "admin" && isAdmin && adminData && (
              <div className="space-y-8">
                <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm">
                  <strong>Operator Console:</strong> Manage incoming service enquiries, contact submissions, orders, and membership upgrades.
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  <section className="space-y-3">
                    <h2 className="font-display text-lg font-semibold">Service Requests ({adminData.serviceRequests.length})</h2>
                    {adminData.serviceRequests.map((sr) => (
                      <div key={sr.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{sr.service_name}</div>
                          <div className="truncate text-xs text-muted-foreground">{sr.name} · {sr.email}</div>
                        </div>
                        <select
                          value={sr.status}
                          onChange={(e) =>
                            adminStatusMutation.mutate({
                              table: "service_requests",
                              id: sr.id,
                              status: e.target.value,
                            })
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
                    <h2 className="font-display text-lg font-semibold">Contact Submissions ({adminData.contacts.length})</h2>
                    {adminData.contacts.map((cs) => (
                      <div key={cs.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{cs.topic} — {cs.name}</div>
                          <div className="truncate text-xs text-muted-foreground">{cs.email}</div>
                        </div>
                        <select
                          value={cs.status}
                          onChange={(e) =>
                            adminStatusMutation.mutate({
                              table: "contact_submissions",
                              id: cs.id,
                              status: e.target.value,
                            })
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
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function ServiceTimeline({ serviceRequestId }: { serviceRequestId: string }) {
  const { data: events = [], isLoading } = useQuery({
    queryKey: ["service_events", serviceRequestId],
    queryFn: () => fetchServiceEvents(serviceRequestId),
  });

  if (isLoading) return <div className="mt-3 text-xs text-muted-foreground">Loading timeline...</div>;
  if (events.length === 0) {
    return (
      <div className="mt-3 rounded-xl border border-border bg-background p-3 text-xs text-muted-foreground">
        Request logged. Our ops team will triage and assign a partner shortly.
      </div>
    );
  }

  return (
    <ul className="mt-3 space-y-2 border-l-2 border-primary/30 pl-3 text-xs">
      {events.map((ev) => (
        <li key={ev.id}>
          <div className="font-semibold text-foreground">
            {ev.status} <span className="font-normal text-muted-foreground">· {ev.actor_label}</span>
          </div>
          {ev.note && <div className="text-muted-foreground">{ev.note}</div>}
        </li>
      ))}
    </ul>
  );
}

function KpiCard({ icon: Icon, label, value }: { icon: typeof Lightbulb; label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="label-mono text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="mt-2 font-display text-3xl font-semibold text-foreground">{value}</div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const cls =
    status === "accepted" || status === "fulfilled" || status === "active" || status === "completed" || status === "resolved"
      ? "bg-growth/15 text-growth"
      : status === "declined" || status === "cancelled"
        ? "bg-destructive/15 text-destructive"
        : "bg-primary/10 text-primary";
  return <span className={`rounded-full px-2.5 py-0.5 label-mono ${cls}`}>{status}</span>;
}

function EmptyBox({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
      {text}
    </div>
  );
}
