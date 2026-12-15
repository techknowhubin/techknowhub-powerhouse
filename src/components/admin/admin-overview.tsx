import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  CreditCard,
  Palette,
  QrCode,
  ShieldCheck,
  Sliders,
  Sparkles,
  Users2,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Database } from "@/lib/supabase/database.types";
import type { SiteSettingsRow } from "@/lib/supabase/queries";

type ContactRow = Database["public"]["Tables"]["contact_submissions"]["Row"];
type ServiceReqRow = Database["public"]["Tables"]["service_requests"]["Row"];
type MembershipReqRow = Database["public"]["Tables"]["membership_requests"]["Row"];
type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
type PartnerRow = Database["public"]["Tables"]["partners"]["Row"];
type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export type AdminTabId =
  | "overview"
  | "operations"
  | "partners"
  | "ideas"
  | "members"
  | "site"
  | "audit";

interface AdminOverviewProps {
  siteSettings: SiteSettingsRow;
  contacts: ContactRow[];
  serviceRequests: ServiceReqRow[];
  membershipRequests: MembershipReqRow[];
  orders: OrderRow[];
  partners: PartnerRow[];
  ideasCount: number;
  memberProfiles: ProfileRow[];
  onNavigate: (tab: AdminTabId) => void;
}

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function AdminOverview({
  siteSettings,
  contacts,
  serviceRequests,
  membershipRequests,
  orders,
  partners,
  ideasCount,
  memberProfiles,
  onNavigate,
}: AdminOverviewProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [range, setRange] = useState<"7d" | "30d" | "all">("7d");

  const stats = useMemo(() => {
    const confirmedOrdersAmt = orders
      .filter((o) => o.status === "paid" || o.status === "fulfilled")
      .reduce((acc, o) => acc + Number(o.total_amount || 0), 0);

    const confirmedMembershipAmt = membershipRequests
      .filter((m) => m.status === "active")
      .reduce((acc, m) => acc + Number(m.amount || 0), 0);

    const confirmedServiceAmt = serviceRequests
      .filter((s) => ["paid", "in_progress", "in_review", "delivered", "completed"].includes(s.status))
      .reduce((acc, s) => acc + Number(s.quoted_amount || 0), 0);

    const confirmedRevenue = confirmedOrdersAmt + confirmedMembershipAmt + confirmedServiceAmt;

    const pendingOrders = orders.filter((o) => o.status === "pending");
    const pendingMemberships = membershipRequests.filter((m) => m.status === "pending");
    const pendingUpiAmt =
      pendingOrders.reduce((acc, o) => acc + Number(o.total_amount || 0), 0) +
      pendingMemberships.reduce((acc, m) => acc + Number(m.amount || 0), 0);
    const pendingUpiCount = pendingOrders.length + pendingMemberships.length;

    const openServices = serviceRequests.filter(
      (s) => !["completed", "cancelled", "delivered"].includes(s.status),
    ).length;
    const openContacts = contacts.filter((c) => c.status !== "resolved").length;
    const activePipelineCount = openServices + openContacts + pendingUpiCount;

    const totalVolumeItems =
      orders.length + serviceRequests.length + membershipRequests.length + contacts.length + partners.length;
    const resolvedItems =
      orders.filter((o) => o.status === "paid" || o.status === "fulfilled").length +
      serviceRequests.filter((s) => ["delivered", "completed"].includes(s.status)).length +
      membershipRequests.filter((m) => m.status === "active").length +
      contacts.filter((c) => c.status === "resolved").length +
      partners.filter((p) => p.verified).length;

    const healthPct = totalVolumeItems > 0 ? Math.round((resolvedItems / totalVolumeItems) * 100) : 100;

    return {
      confirmedRevenue,
      pendingUpiAmt,
      pendingUpiCount,
      activePipelineCount,
      resolvedItems,
      totalVolumeItems,
      healthPct,
    };
  }, [orders, membershipRequests, serviceRequests, contacts, partners]);

  // Build 7-day stacked activity bars from real timestamps
  const dailyBars = useMemo(() => {
    const days: {
      label: string;
      dateLabel: string;
      orders: number;
      services: number;
      memberships: number;
    }[] = [];

    const now = new Date();
    const span = range === "7d" ? 7 : range === "30d" ? 7 : 7;
    const bucketDays = range === "30d" ? 4 : 1;

    for (let i = span - 1; i >= 0; i--) {
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      end.setDate(end.getDate() - i * bucketDays);
      const start = new Date(end);
      start.setDate(start.getDate() - (bucketDays - 1));
      start.setHours(0, 0, 0, 0);

      const inWindow = (iso: string) => {
        if (range === "all") return true;
        const t = new Date(iso).getTime();
        return t >= start.getTime() && t <= end.getTime();
      };

      const oCount =
        range === "all"
          ? Math.max(0, Math.round(orders.length / 7))
          : orders.filter((o) => inWindow(o.created_at)).length;
      const sCount =
        range === "all"
          ? Math.max(0, Math.round(serviceRequests.length / 7))
          : serviceRequests.filter((s) => inWindow(s.created_at)).length;
      const mCount =
        range === "all"
          ? Math.max(0, Math.round(membershipRequests.length / 7))
          : membershipRequests.filter((m) => inWindow(m.created_at)).length;

      days.push({
        label:
          range === "30d"
            ? `W${span - i}`
            : end.toLocaleDateString("en-IN", { weekday: "short" }),
        dateLabel: end.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        orders: oCount,
        services: sCount,
        memberships: mCount,
      });
    }
    return days;
  }, [orders, serviceRequests, membershipRequests, range]);

  const maxBarTotal = Math.max(
    4,
    ...dailyBars.map((d) => d.orders + d.services + d.memberships),
  );

  const recentFeed = useMemo(() => {
    type FeedItem = {
      id: string;
      title: string;
      sub: string;
      amountLabel: string;
      status: string;
      createdAt: string;
      tone: "blue" | "green" | "coral";
    };
    const list: FeedItem[] = [
      ...orders.slice(0, 4).map((o) => ({
        id: `ord-${o.id}`,
        title: "Marketplace Order",
        sub: o.payment_reference ? `UTR ${o.payment_reference}` : "Awaiting UTR",
        amountLabel: INR.format(Number(o.total_amount || 0)),
        status: o.status,
        createdAt: o.created_at,
        tone: "blue" as const,
      })),
      ...serviceRequests.slice(0, 4).map((s) => ({
        id: `srv-${s.id}`,
        title: s.service_name,
        sub: s.name,
        amountLabel: s.quoted_amount ? INR.format(Number(s.quoted_amount)) : s.status,
        status: s.status,
        createdAt: s.created_at,
        tone: "green" as const,
      })),
      ...membershipRequests.slice(0, 3).map((m) => ({
        id: `mem-${m.id}`,
        title: `${m.requested_tier} Plan`,
        sub: `${m.billing_cycle} · ${m.payment_reference || "Pending UTR"}`,
        amountLabel: INR.format(Number(m.amount || 0)),
        status: m.status,
        createdAt: m.created_at,
        tone: "coral" as const,
      })),
    ];
    return list
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 6);
  }, [orders, serviceRequests, membershipRequests]);

  const mixItems = [
    { label: "Service Requests", count: serviceRequests.length, color: "bg-primary" },
    { label: "Marketplace Orders", count: orders.length, color: "bg-growth" },
    { label: "Memberships", count: membershipRequests.length, color: "bg-primary-soft" },
    { label: "Partners", count: partners.length, color: "bg-coral" },
    { label: "Network Ideas", count: ideasCount, color: "bg-foreground/70" },
    { label: "Inquiries", count: contacts.length, color: "bg-muted-foreground/50" },
  ];
  const mixTotal = Math.max(
    1,
    mixItems.reduce((acc, m) => acc + m.count, 0),
  );

  // Semi-circle gauge geometry
  const gaugeRadius = 74;
  const gaugeCirc = Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc * (1 - Math.min(100, Math.max(0, stats.healthPct)) / 100);

  return (
    <div className="space-y-5">
      {/* Row 1: Revenue & Activity Overview (8 cols) + UPI & Quick Actions Card (4 cols) */}
      <div className="grid gap-5 xl:grid-cols-12">
        {/* Main Analytics Card */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card xl:col-span-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Chart Area */}
            <div className="flex flex-col justify-between lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-display text-3xl font-bold tracking-tight text-foreground">
                    {INR.format(stats.confirmedRevenue)}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Confirmed ecosystem revenue & activity
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-xs">
                  {(["7d", "30d", "all"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRange(r)}
                      className={`rounded-full px-2.5 py-1 font-medium uppercase transition-colors ${
                        range === r
                          ? "bg-gradient-electric text-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap items-center justify-end gap-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Orders
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-growth" /> Services
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-coral" /> Memberships
                </span>
              </div>

              {/* Stacked Bar Columns */}
              <div className="relative mt-4 flex h-48 items-end justify-between gap-2.5 border-b border-border/70 pb-2 pt-6">
                {dailyBars.map((bar, idx) => {
                  const total = bar.orders + bar.services + bar.memberships;
                  const heightPct = Math.max(12, Math.round((total / maxBarTotal) * 100));
                  const isActive = hoveredBar === idx || (hoveredBar === null && idx === dailyBars.length - 1);
                  const ordPct = total > 0 ? (bar.orders / total) * 100 : 34;
                  const srvPct = total > 0 ? (bar.services / total) * 100 : 33;
                  const memPct = total > 0 ? (bar.memberships / total) * 100 : 33;

                  return (
                    <div
                      key={`${bar.label}-${idx}`}
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="group relative flex h-full flex-1 flex-col items-center justify-end"
                    >
                      {isActive && (
                        <div className="pointer-events-none absolute -top-2 z-10 w-32 -translate-y-full rounded-xl border border-border bg-popover p-2.5 text-[11px] shadow-elevated">
                          <div className="font-semibold text-foreground">{bar.dateLabel}</div>
                          <div className="mt-1 space-y-0.5 text-muted-foreground">
                            <div className="flex justify-between">
                              <span>Orders</span>
                              <span className="font-mono font-medium text-foreground">{bar.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Services</span>
                              <span className="font-mono font-medium text-foreground">{bar.services}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Plans</span>
                              <span className="font-mono font-medium text-foreground">{bar.memberships}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`flex w-full max-w-[44px] flex-col-reverse overflow-hidden rounded-xl transition-all duration-200 ${
                          isActive ? "ring-2 ring-primary/30" : "opacity-65 hover:opacity-95"
                        }`}
                      >
                        {total === 0 ? (
                          <div className="h-full w-full bg-surface-2" />
                        ) : (
                          <>
                            <div style={{ height: `${ordPct}%` }} className="w-full bg-primary" />
                            <div style={{ height: `${srvPct}%` }} className="w-full bg-growth" />
                            <div style={{ height: `${memPct}%` }} className="w-full bg-coral" />
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 flex justify-between gap-2.5 text-center text-[11px] font-medium text-muted-foreground">
                {dailyBars.map((bar, idx) => (
                  <span key={`${bar.label}-lbl-${idx}`} className="flex-1">
                    {bar.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right KPI Stack */}
            <div className="flex flex-col justify-between gap-4 border-t border-border pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div>
                <div className="text-xs font-medium text-muted-foreground">Pending UPI Review</div>
                <div className="mt-1 font-display text-2xl font-bold text-foreground">
                  {INR.format(stats.pendingUpiAmt)}
                </div>
                <div className="mt-1 text-[11px] font-medium text-coral">
                  {stats.pendingUpiCount} awaiting UTR confirmation
                </div>
              </div>

              <div className="border-t border-border/70 pt-4">
                <div className="text-xs font-medium text-muted-foreground">Active Pipeline</div>
                <div className="mt-1 font-display text-2xl font-bold text-foreground">
                  {stats.activePipelineCount}
                </div>
                <div className="mt-1 text-[11px] font-medium text-primary">
                  Open services, inquiries & orders
                </div>
              </div>

              <div className="border-t border-border/70 pt-4">
                <div className="text-xs font-medium text-muted-foreground">Ecosystem Members</div>
                <div className="mt-1 font-display text-2xl font-bold text-foreground">
                  {memberProfiles.length}
                </div>
                <div className="mt-1 text-[11px] font-medium text-growth">
                  {partners.filter((p) => p.verified).length} verified partners active
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: UPI Treasury Card + Quick Actions + Recent Members */}
        <section className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-card xl:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-semibold text-foreground">UPI Treasury</h2>
                <p className="text-xs text-muted-foreground">Quick admin actions</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("site")}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground hover:bg-accent"
              >
                Edit UPI
              </button>
            </div>

            {/* Signature Electric Blue Gradient Card */}
            <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-electric p-4 text-white shadow-glow-soft">
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 blur-xl" />
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/75">
                <span>Manual UPI · Soft Launch</span>
                <QrCode className="h-4 w-4 text-white/90" />
              </div>
              <div className="mt-4 font-mono text-sm font-semibold tracking-tight">
                {siteSettings.upi_id || "techknowhub@upi"}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <span>{siteSettings.upi_payee_name || "TechKnowHub India"}</span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white">
                  Active
                </span>
              </div>
            </div>

            {/* 5 Quick Action Buttons */}
            <div className="mt-4 grid grid-cols-5 gap-2 text-center">
              {(
                [
                  { label: "Orders", icon: CreditCard, tab: "operations" },
                  { label: "Services", icon: Sliders, tab: "operations" },
                  { label: "Partners", icon: Briefcase, tab: "partners" },
                  { label: "Members", icon: Users2, tab: "members" },
                  { label: "Theme", icon: Palette, tab: "site" },
                ] as const
              ).map((qa) => {
                const Icon = qa.icon;
                return (
                  <button
                    key={qa.label}
                    type="button"
                    onClick={() => onNavigate(qa.tab)}
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground group-hover:text-foreground">
                      {qa.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Members Strip */}
          <div className="mt-5 border-t border-border/70 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Recent members</span>
              <button
                type="button"
                onClick={() => onNavigate("members")}
                className="text-[11px] font-medium text-primary hover:underline"
              >
                View all
              </button>
            </div>
            <div className="mt-3 flex items-center gap-3 overflow-x-auto pb-1">
              {memberProfiles.length === 0 ? (
                <span className="text-xs text-muted-foreground">No members loaded yet.</span>
              ) : (
                memberProfiles.slice(0, 6).map((mp) => {
                  const initials = (mp.full_name || "M")
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();
                  const firstName = (mp.full_name || "Member").split(" ")[0];
                  return (
                    <button
                      key={mp.id}
                      type="button"
                      onClick={() => onNavigate("members")}
                      className="flex shrink-0 flex-col items-center gap-1"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-electric text-xs font-semibold text-white">
                        {initials}
                      </span>
                      <span className="max-w-[48px] truncate text-[11px] text-muted-foreground">
                        {firstName}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Row 2: Fulfillment Progress (5 cols) + Site & Theme Quick Banner (7 cols) */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">
                Fulfillment Capacity
              </h2>
              <p className="text-xs text-muted-foreground">Resolved vs total ecosystem tasks</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("operations")}
              className="rounded-full p-1.5 text-muted-foreground hover:bg-surface hover:text-foreground"
              aria-label="Open operations"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-surface-2">
            <div
              style={{ width: `${Math.max(8, stats.healthPct)}%` }}
              className="h-full rounded-full bg-gradient-electric transition-all duration-500"
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="font-mono font-semibold text-foreground">
              {stats.resolvedItems} resolved
            </span>
            <span className="text-muted-foreground">{stats.totalVolumeItems} total items</span>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                <Sparkles className="h-3 w-3" /> Live Site Controls
              </div>
              <h2 className="mt-2 font-display text-base font-semibold text-foreground">
                Theme: <span className="capitalize">{siteSettings.default_theme}</span> · Announcement{" "}
                {siteSettings.announcement_enabled ? "On" : "Off"}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {siteSettings.maintenance_mode
                  ? "Maintenance mode is currently active for non-admin visitors."
                  : `All enabled pillars are live for ${siteSettings.support_city || "Bengaluru"} & India founders.`}
              </p>
              <button
                type="button"
                onClick={() => onNavigate("site")}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Configure site & theme <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Decorative stepped blocks matching reference aesthetic in TechKnowHub blues */}
            <div className="hidden items-end gap-1.5 sm:flex" aria-hidden="true">
              {[28, 44, 60, 76].map((h, i) => (
                <div
                  key={h}
                  style={{ height: `${h}px` }}
                  className={`w-4 rounded-md ${
                    i === 3
                      ? "bg-gradient-electric"
                      : i === 2
                        ? "bg-primary/60"
                        : i === 1
                          ? "bg-primary/30"
                          : "bg-primary/15"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Ecosystem Mix (4 cols) + Platform Health Gauge (4 cols) + Recent Activity (4 cols) */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Ecosystem Mix */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">Ecosystem Mix</h2>
              <p className="text-xs text-muted-foreground">Records by module</p>
            </div>
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
              Live
            </span>
          </div>

          <div className="mt-3 font-display text-2xl font-bold text-foreground">
            {mixTotal} <span className="text-xs font-normal text-muted-foreground">records</span>
          </div>

          {/* Segmented Bar */}
          <div className="mt-3 flex h-3 w-full gap-1 overflow-hidden rounded-full bg-surface-2 p-0.5">
            {mixItems.map((item) => {
              const w = Math.max(4, Math.round((item.count / mixTotal) * 100));
              return (
                <div
                  key={item.label}
                  style={{ width: `${w}%` }}
                  className={`h-full rounded-full ${item.color}`}
                  title={`${item.label}: ${item.count}`}
                />
              );
            })}
          </div>

          <ul className="mt-4 space-y-2 text-xs">
            {mixItems.map((item) => {
              const pct = Math.round((item.count / mixTotal) * 100);
              return (
                <li key={item.label} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
                    {item.label}
                  </span>
                  <span className="font-mono font-medium text-foreground">
                    {item.count} ({pct}%)
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Platform Health Gauge */}
        <section className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">
                Operations Health
              </h2>
              <p className="text-xs text-muted-foreground">Resolution rate</p>
            </div>
            <ShieldCheck className="h-4 w-4 text-growth" />
          </div>

          <div className="my-2 flex flex-col items-center">
            <svg viewBox="0 0 180 105" className="w-48 overflow-visible">
              <path
                d="M 16 92 A 74 74 0 0 1 164 92"
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                strokeLinecap="round"
                className="text-surface-2"
              />
              <path
                d="M 16 92 A 74 74 0 0 1 164 92"
                fill="none"
                stroke="url(#tkhGaugeGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={gaugeCirc}
                strokeDashoffset={gaugeOffset}
              />
              <defs>
                <linearGradient id="tkhGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0E163B" />
                  <stop offset="55%" stopColor="#1F3FA6" />
                  <stop offset="100%" stopColor="#22B573" />
                </linearGradient>
              </defs>
            </svg>
            <div className="-mt-11 text-center">
              <div className="font-display text-3xl font-bold text-foreground">
                {stats.healthPct}%
              </div>
              <div className="text-[11px] text-muted-foreground">of items verified / completed</div>
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            Aggregated from orders, service timelines, partner verifications, and contact resolutions.
          </p>
        </section>

        {/* Recent Activity Feed */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">
                Recent Activity
              </h2>
              <p className="text-xs text-muted-foreground">Latest orders & requests</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("operations")}
              className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-foreground hover:bg-accent"
            >
              Manage
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {recentFeed.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                No recent orders or service requests yet.
              </div>
            ) : (
              recentFeed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate("operations")}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-surface"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${
                        item.tone === "blue"
                          ? "bg-primary/12 text-primary"
                          : item.tone === "green"
                            ? "bg-growth/15 text-growth"
                            : "bg-coral/15 text-coral"
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-foreground">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">{item.sub}</div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-xs font-semibold text-foreground">
                      {item.amountLabel}
                    </div>
                    <div className="text-[10px] capitalize text-muted-foreground">{item.status}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
