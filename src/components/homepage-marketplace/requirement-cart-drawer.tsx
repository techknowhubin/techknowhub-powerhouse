import { ArrowRight, CheckCircle2, ClipboardList, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { createServiceRequest } from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";
import { formatPriceLabel, type ConfiguredRequirement } from "./solution-detail-modal";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(10, "Please enter a valid 10-digit mobile number (+91)"),
  company: z.string().trim().min(2, "Please enter your company or startup name"),
  city: z.string().trim().min(2, "Please enter your city"),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please accept the Service Terms to submit" }),
  }),
});

export function RequirementCartDrawer({
  open,
  onOpenChange,
  items,
  onRemove,
  onClear,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ConfiguredRequirement[];
  onRemove: (uid: string) => void;
  onClear: () => void;
}) {
  const { user, profile } = useAuth();
  const [name, setName] = useState(profile?.full_name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("+91 ");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState(
    profile?.city && profile.city.toLowerCase() !== "hyderabad" ? profile.city : "Bengaluru",
  );
  const [extraNotes, setExtraNotes] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const pricedItems = items.filter((i) => i.offering.price !== null);
  const quoteItems = items.filter((i) => i.offering.price === null);
  const estimatedSubtotal = pricedItems.reduce((acc, i) => acc + (i.offering.price ?? 0), 0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || items.length === 0) return;
    setErrors({});
    setSubmitError(null);

    const parsed = enquirySchema.safeParse({
      name,
      email,
      phone,
      company,
      city,
      termsAccepted,
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    const reference = `TKH-MKT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const itemLines = items.map((item, idx) => {
      const opts = Object.entries(item.options)
        .map(([k, v]) => `${k}: ${v}`)
        .join(" | ");
      return `${idx + 1}. [${item.categoryName}] ${item.offering.name} — ${formatPriceLabel(item.offering)}${
        opts ? `\n   Options: ${opts}` : ""
      }`;
    });

    const notes = [
      "Consolidated Marketplace Enquiry",
      `Reference: ${reference}`,
      `City: ${parsed.data.city}`,
      `Selected Solutions (${items.length}):`,
      ...itemLines,
      "",
      `Estimated Fixed-Price Subtotal: ₹${estimatedSubtotal.toLocaleString("en-IN")}${
        quoteItems.length > 0 ? ` + ${quoteItems.length} custom quote item(s)` : ""
      }`,
      extraNotes.trim() ? `Additional Notes: ${extraNotes.trim()}` : "",
      `Service Terms Consent: Accepted (${new Date().toISOString()})`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    try {
      await createServiceRequest({
        userId: user?.id ?? null,
        serviceSlug: items.length === 1 ? items[0].offering.slug : "consolidated-marketplace-enquiry",
        serviceName:
          items.length === 1
            ? items[0].offering.name
            : `Consolidated Solutions Enquiry (${items.length} items)`,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        company: parsed.data.company,
        notes,
      });
      setRefCode(reference);
      onClear();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col justify-between overflow-y-auto sm:max-w-lg">
        <div>
          <SheetHeader className="border-b border-border pb-4 text-left">
            <div className="flex items-center gap-2 text-primary">
              <ClipboardList className="h-4 w-4" />
              <span className="label-mono">Unified Requirement Builder</span>
            </div>
            <SheetTitle className="font-display text-xl font-semibold">
              Your Consolidated Enquiry ({items.length})
            </SheetTitle>
          </SheetHeader>

          {refCode ? (
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pastel-mint">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </span>
                <div>
                  <div className="label-mono text-primary">Enquiry Submitted</div>
                  <div className="font-display text-lg font-semibold">
                    Ref: <span className="font-mono">{refCode}</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Our team has received your consolidated requirement and will share a unified scope &amp; quote at{" "}
                <strong className="text-foreground">{email}</strong> within 24 business hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRefCode(null);
                  onOpenChange(false);
                }}
                className="mt-5 w-full rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white"
              >
                Done
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
              <ClipboardList className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm font-medium text-foreground">No solutions added yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Browse the 8 business solution categories and click &ldquo;Add to Enquiry&rdquo; or &ldquo;Explore Details&rdquo; to build a combined request.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {/* Itemized List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.uid}
                    className="rounded-2xl border border-border bg-surface p-3.5 text-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="label-mono text-[10px] text-primary">{item.categoryName}</div>
                        <div className="font-display font-semibold text-foreground">
                          {item.offering.name}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-muted-foreground">
                          {formatPriceLabel(item.offering)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.uid)}
                        aria-label={`Remove ${item.offering.name}`}
                        className="rounded-full p-1.5 text-muted-foreground hover:bg-accent hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {Object.keys(item.options).length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {Object.entries(item.options).map(([k, v]) => (
                          <span
                            key={k}
                            className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                          >
                            {k}: <strong className="text-foreground">{v}</strong>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Estimate Summary */}
              <div className="rounded-2xl border border-border bg-card p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Estimated starting total ({pricedItems.length} priced)</span>
                  <span className="font-display text-base font-semibold text-foreground">
                    ₹{estimatedSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                {quoteItems.length > 0 && (
                  <div className="mt-1.5 flex items-center justify-between text-muted-foreground">
                    <span>Custom-scoped items ({quoteItems.length})</span>
                    <span className="font-semibold text-primary">Quote Required</span>
                  </div>
                )}
              </div>

              {/* Consolidated Submission Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-3 border-t border-border pt-4">
                <div className="label-mono text-foreground">Your Contact Details</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name *"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                    />
                    {errors.name && <p className="mt-1 text-[11px] text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email *"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                    />
                    {errors.email && <p className="mt-1 text-[11px] text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 phone *"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                    />
                    {errors.phone && <p className="mt-1 text-[11px] text-destructive">{errors.phone}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Startup / Company *"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                    />
                    {errors.company && <p className="mt-1 text-[11px] text-destructive">{errors.company}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City *"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                    />
                    {errors.city && <p className="mt-1 text-[11px] text-destructive">{errors.city}</p>}
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="Optional: describe combined goals, deadlines, or custom requirements..."
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
                />

                <div>
                  <label className="flex cursor-pointer items-start gap-2 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 rounded border-border accent-primary"
                    />
                    <span>
                      I agree to the{" "}
                      <a
                        href="/legal/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline"
                      >
                        Service Terms
                      </a>
                      .
                    </span>
                  </label>
                  {errors.termsAccepted && (
                    <p className="mt-1 text-[11px] text-destructive">{errors.termsAccepted}</p>
                  )}
                </div>

                {submitError && (
                  <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : `Submit Consolidated Enquiry (${items.length})`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
