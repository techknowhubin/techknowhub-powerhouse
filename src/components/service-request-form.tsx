import { CheckCircle2, ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { services as defaultServices, type Service } from "@/data/services";
import { createServiceRequest } from "@/lib/supabase/queries";
import { useAuth } from "@/lib/auth-context";

const TIMELINE_OPTIONS = [
  "ASAP (within 1 week)",
  "2–4 weeks",
  "1–2 months",
  "Flexible / Exploring",
] as const;

const BUDGET_OPTIONS = [
  "Under ₹15,000",
  "₹15,000 – ₹35,000",
  "₹35,000 – ₹75,000",
  "₹75,000+",
  "Need a quote first",
] as const;

const requestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit mobile number (+91)")
    .max(16, "Phone number is too long"),
  company: z.string().trim().min(2, "Please enter your company or startup name"),
  city: z.string().trim().min(2, "Please enter your city"),
  serviceSlug: z.string().min(1, "Please select a service or 'General Consultation'"),
  brief: z.string().trim().min(20, "Please share at least 20 characters about your requirement"),
  timeline: z.string().min(1, "Please select a preferred timeline"),
  budget: z.string().min(1, "Please select an approximate budget"),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the Service Terms to submit" }),
  }),
});

export function ServiceRequestForm({
  preselectedService,
  serviceList = defaultServices,
  onSuccess,
}: {
  preselectedService?: Service | null;
  serviceList?: Service[];
  onSuccess?: () => void;
}) {
  const { user, profile } = useAuth();
  const [name, setName] = useState(profile?.full_name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("+91 ");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState(
    profile?.city && profile.city.toLowerCase() !== "hyderabad" ? profile.city : "Bengaluru",
  );
  const [serviceSlug, setServiceSlug] = useState(preselectedService?.slug ?? "general-consultation");
  const [brief, setBrief] = useState("");
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[4]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const selectedService = serviceList.find((s) => s.slug === serviceSlug);
  const resolvedServiceName =
    serviceSlug === "general-consultation"
      ? "General Service Consultation"
      : selectedService?.name ?? preselectedService?.name ?? "Service Request";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrors({});
    setSubmitError(null);

    const parsed = requestSchema.safeParse({
      name,
      email,
      phone,
      company,
      city,
      serviceSlug,
      brief,
      timeline,
      budget,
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

    const reference = `TKH-SRV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const formattedNotes = [
      parsed.data.brief,
      "",
      "--- Request Details ---",
      `Reference: ${reference}`,
      `City: ${parsed.data.city}`,
      `Preferred Timeline: ${parsed.data.timeline}`,
      `Approximate Budget: ${parsed.data.budget}`,
      `Service Terms Consent: Accepted (${new Date().toISOString()})`,
    ].join("\n");

    setSubmitting(true);
    try {
      await createServiceRequest({
        userId: user?.id ?? null,
        serviceSlug: parsed.data.serviceSlug,
        serviceName: resolvedServiceName,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        company: parsed.data.company,
        notes: formattedNotes,
      });
      setRefCode(reference);
      onSuccess?.();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refCode) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pastel-mint">
            <CheckCircle2 className="h-6 w-6 text-primary" />
          </span>
          <div>
            <div className="label-mono text-primary">Request received</div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Reference: <span className="font-mono">{refCode}</span>
            </h3>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Thank you, <strong className="text-foreground">{name}</strong>. Your request for{" "}
          <strong className="text-foreground">{resolvedServiceName}</strong> has been logged.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground">
          <div className="font-semibold text-foreground">What happens next</div>
          <ol className="mt-2 list-decimal space-y-1.5 pl-4">
            <li>Our Bengaluru solutions lead reviews your brief within 24 business hours.</li>
            <li>You&apos;ll receive a scoped quote, timeline, and deliverable checklist at {email}.</li>
            <li>Once approved, you can track progress and message our team in your Dashboard.</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className="label-mono text-muted-foreground">Request a service</div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Your name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Work email *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.in"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Phone (+91) *</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Company / Startup *</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Labs"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          {errors.company && <p className="mt-1 text-xs text-destructive">{errors.company}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">City *</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Bengaluru"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          />
          {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">Service *</label>
        <select
          value={serviceSlug}
          onChange={(e) => setServiceSlug(e.target.value)}
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="general-consultation">Not sure yet — General Service Consultation</option>
          {serviceList.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} ({s.category})
            </option>
          ))}
        </select>
        {errors.serviceSlug && <p className="mt-1 text-xs text-destructive">{errors.serviceSlug}</p>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Preferred timeline *</label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.timeline && <p className="mt-1 text-xs text-destructive">{errors.timeline}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Approximate budget *</label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && <p className="mt-1 text-xs text-destructive">{errors.budget}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">
          Project brief * <span className="font-normal text-muted-foreground">(min 20 characters)</span>
        </label>
        <textarea
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell us what you're building, key goals, and any reference links..."
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
        {errors.brief && <p className="mt-1 text-xs text-destructive">{errors.brief}</p>}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
          />
          <span>
            I agree to the{" "}
            <a
              href="/legal/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline hover:text-primary/80"
            >
              Service Terms
            </a>
            .
          </span>
        </label>
        {errors.termsAccepted && <p className="mt-1 text-xs text-destructive">{errors.termsAccepted}</p>}
      </div>

      {submitError && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting request..." : "Submit service request"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
