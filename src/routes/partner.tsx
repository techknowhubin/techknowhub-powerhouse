import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Briefcase, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { ServiceThread } from "@/components/service-thread";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useAuth } from "@/lib/auth-context";
import {
  fetchMyPartnerRecord,
  fetchPartnerServiceRequests,
  partnerUpdateServiceRequest,
} from "@/lib/supabase/queries";

export const Route = createFileRoute("/partner")({
  head: () => ({
    meta: [
      { title: "Partner Portal — TechKnowHub" },
      {
        name: "description",
        content:
          "Verified Partner Portal for managing assigned Eco Solutions requests, direct-invoice quotes, and founder deliverables.",
      },
    ],
  }),
  component: PartnerPortalPage,
});

function PartnerPortalPage() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const [quoteDrafts, setQuoteDrafts] = useState<Record<string, string>>({});
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [openThreadId, setOpenThreadId] = useState<string | null>(null);

  const { data: partnerLink, isLoading: partnerLoading } = useQuery({
    queryKey: ["my_partner_record", user?.id],
    queryFn: () => fetchMyPartnerRecord(user!.id),
    enabled: Boolean(user?.id),
  });

  const partner = partnerLink?.partners as
    | { id: string; name: string; city: string; verified: boolean }
    | null
    | undefined;

  const { data: requests = [], isLoading: reqsLoading } = useQuery({
    queryKey: ["partner_service_requests", partner?.id],
    queryFn: () => fetchPartnerServiceRequests(partner!.id),
    enabled: Boolean(partner?.id),
  });

  const updateMutation = useMutation({
    mutationFn: (payload: {
      requestId: string;
      status: "quoted" | "in_progress" | "in_review" | "delivered";
      quotedAmount?: number | null;
      note?: string;
    }) => partnerUpdateServiceRequest(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["partner_service_requests", partner?.id],
      });
    },
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="mx-auto min-h-[75vh] max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {loading || partnerLoading ? (
          <div className="rounded-3xl border border-border bg-surface p-10 text-center text-sm text-muted-foreground">
            Loading Partner Portal...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-border bg-surface p-10 text-center">
            <Briefcase className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Partner Portal Sign-in</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in with your verified TechKnowHub partner account to manage assigned Eco
              Solutions leads and send direct quotes.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
            >
              Log in <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : !partner ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-10 text-center">
            <ShieldAlert className="mx-auto h-10 w-10 text-coral" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Partner Account Required</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Your account (<span className="font-mono text-foreground">{user.email}</span>) is not
              linked to a verified partner profile yet. Contact TechKnowHub Ops to link your user
              ID (<span className="font-mono">{user.id}</span>).
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
            >
              Go to Member Dashboard
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="label-mono text-primary">Partner Portal</span>
                  {partner.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-growth/15 px-2.5 py-0.5 text-[11px] font-semibold text-growth">
                      <CheckCircle2 className="h-3 w-3" /> Verified Partner
                    </span>
                  )}
                </div>
                <h1 className="mt-1 font-display text-3xl font-semibold">{partner.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {partner.city} · Direct founder invoicing model — submit quotes, update delivery
                  stages, and message founders directly.
                </p>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold hover:bg-accent"
              >
                Member Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {reqsLoading ? (
              <div className="rounded-3xl border border-border bg-surface p-8 text-center text-sm text-muted-foreground">
                Loading assigned requests...
              </div>
            ) : requests.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
                <Clock className="mx-auto h-8 w-8 text-muted-foreground" />
                <h2 className="mt-3 font-display text-lg font-semibold">No Assigned Leads Yet</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  When TechKnowHub Ops assigns a founder request to {partner.name}, it will appear
                  here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {requests.map((sr) => {
                  const quoteVal =
                    quoteDrafts[sr.id] ?? (sr.quoted_amount ? String(sr.quoted_amount) : "");
                  const noteVal = noteDrafts[sr.id] ?? "";
                  const threadOpen = openThreadId === sr.id;

                  return (
                    <section
                      key={sr.id}
                      className="rounded-3xl border border-border bg-surface p-6 shadow-card"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 label-mono text-primary">
                              {sr.status}
                            </span>
                            {sr.quoted_amount && (
                              <span className="rounded-full bg-growth/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-growth">
                                Quote: ₹{sr.quoted_amount}
                              </span>
                            )}
                          </div>
                          <h2 className="mt-2 font-display text-xl font-semibold">
                            {sr.service_name}
                          </h2>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Founder: {sr.name} · {sr.email} {sr.phone ? `· ${sr.phone}` : ""}
                            {sr.company ? ` · ${sr.company}` : ""}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setOpenThreadId(threadOpen ? null : sr.id)}
                          className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold hover:bg-accent"
                        >
                          {threadOpen ? "Hide Messages" : "Open Messages"}
                        </button>
                      </div>

                      {sr.notes && (
                        <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-sm text-foreground/90">
                          {sr.notes}
                        </div>
                      )}

                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        <input
                          type="number"
                          min={0}
                          value={quoteVal}
                          onChange={(e) =>
                            setQuoteDrafts((d) => ({ ...d, [sr.id]: e.target.value }))
                          }
                          placeholder="Direct-invoice quote (₹)"
                          className="rounded-xl border border-border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary"
                        />
                        <input
                          value={noteVal}
                          onChange={(e) =>
                            setNoteDrafts((d) => ({ ...d, [sr.id]: e.target.value }))
                          }
                          placeholder="Milestone / deliverable note for founder..."
                          className="rounded-xl border border-border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary sm:col-span-2"
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {(
                          [
                            { status: "quoted", label: "Send Quote" },
                            { status: "in_progress", label: "Mark In Progress" },
                            { status: "in_review", label: "Submit for Review" },
                            { status: "delivered", label: "Mark Delivered" },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.status}
                            type="button"
                            disabled={updateMutation.isPending}
                            onClick={() =>
                              updateMutation.mutate({
                                requestId: sr.id,
                                status: btn.status,
                                quotedAmount: quoteVal ? Number(quoteVal) : null,
                                note: noteVal,
                              })
                            }
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                              sr.status === btn.status
                                ? "bg-gradient-electric text-white shadow-glow-soft"
                                : "border border-border bg-background text-foreground hover:bg-accent"
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>

                      {threadOpen && (
                        <ServiceThread
                          serviceRequestId={sr.id}
                          userId={user.id}
                          senderRole="partner"
                          senderName={partner.name}
                        />
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
