import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Handshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServiceRequestForm } from "@/components/service-request-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Modal } from "@/components/ui/modal";
import { services, type Service } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) {
      throw notFound();
    }
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) {
      return {
        meta: [{ title: "Service Not Found — TechKnowHub" }],
      };
    }
    return {
      meta: [
        { title: `${s.name} in Bengaluru | TechKnowHub Eco Solutions` },
        {
          name: "description",
          content: `${s.summary} Delivered by ${s.provider} in ${s.timeline}. Starting at ₹${s.price.toLocaleString("en-IN")}.`,
        },
        { property: "og:title", content: `${s.name} — TechKnowHub Bengaluru` },
        { property: "og:description", content: s.summary },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: ServiceDetailPage,
});

function priceSuffix(s: Service) {
  if (s.priceUnit === "one-time") return "one-time";
  if (s.priceUnit === "onwards") return "onwards";
  return s.priceUnit;
}

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const [modalOpen, setModalOpen] = useState(false);

  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  const serviceFaqs = [
    {
      q: `Who delivers ${service.name}?`,
      a:
        service.provider === "In-house Team"
          ? "This service is delivered directly by TechKnowHub's in-house team in Bengaluru, with direct milestone tracking in your dashboard."
          : "This service is delivered by a vetted TechKnowHub Verified Partner in Bengaluru, with TechKnowHub acting as your single point of accountability from brief to handover.",
    },
    {
      q: "Is GST invoicing included?",
      a: "Yes. Every TechKnowHub engagement includes a GST-compliant tax invoice for your startup or business.",
    },
    {
      q: "How long does it take to get started?",
      a: `Once you submit your brief, we send a scoped quote within 24 business hours. Typical delivery for ${service.name} is ${service.timeline}.`,
    },
  ];

  const isInHouse = service.provider === "In-house Team";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/services"
            search={{ category: service.category } as never}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {service.category}
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            {/* Left: Overview & Deliverables */}
            <div className="space-y-8">
              <div className="rounded-[32px] border border-border bg-card p-7 shadow-card sm:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-mono text-primary">{service.category}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                      isInHouse ? "bg-primary/10 text-primary" : "bg-growth/15 text-growth"
                    }`}
                  >
                    {isInHouse ? <ShieldCheck className="h-3 w-3" /> : <Handshake className="h-3 w-3" />}
                    {service.provider}
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                    {service.tier} tier
                  </span>
                </div>

                <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                  {service.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{service.summary}</p>

                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-6">
                  <div>
                    <div className="label-mono text-muted-foreground">Starting at</div>
                    <div className="mt-1 font-display text-3xl font-semibold text-foreground">
                      ₹{service.price.toLocaleString("en-IN")}
                      <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                        {priceSuffix(service)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="label-mono text-muted-foreground">Estimated timeline</div>
                    <div className="mt-1 flex items-center gap-1.5 font-display text-xl font-semibold text-foreground">
                      <Clock className="h-4 w-4 text-primary" /> {service.timeline}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.02]"
                  >
                    Request this service <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    Talk to us first
                  </Link>
                </div>
              </div>

              {/* Deliverables */}
              <div className="rounded-[32px] border border-border bg-card p-7 shadow-card sm:p-10">
                <span className="label-mono text-primary">What is included</span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Deliverables &amp; Scope
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface p-4 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service FAQs */}
              <div className="rounded-[32px] border border-border bg-card p-7 shadow-card sm:p-10">
                <span className="label-mono text-primary">FAQ</span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Questions about this service
                </h2>
                <Accordion type="single" collapsible className="mt-4">
                  {serviceFaqs.map((item, idx) => (
                    <AccordionItem
                      key={item.q}
                      value={`sfaq-${idx}`}
                      className={idx === serviceFaqs.length - 1 ? "border-b-0" : ""}
                    >
                      <AccordionTrigger className="py-4 font-display text-base font-semibold text-foreground hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Right: Inline Request Form */}
            <div className="rounded-[32px] border border-border bg-card p-6 shadow-elevated sm:p-8 lg:sticky lg:top-24">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="label-mono">Bengaluru Eco Solutions</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Get a scoped quote for {service.name}
              </h2>
              <p className="mt-1 mb-5 text-xs text-muted-foreground">
                Share your brief below. We&apos;ll respond within 24 hours with a fixed scope and kickoff plan.
              </p>
              <ServiceRequestForm preselectedService={service} />
            </div>
          </div>

          {/* Related Services */}
          {related.length > 0 && (
            <section className="mt-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="label-mono text-primary">Related Services</span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                    More in {service.category}
                  </h2>
                </div>
                <Link
                  to="/services"
                  search={{ category: service.category } as never}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to="/services/$slug"
                    params={{ slug: r.slug }}
                    className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
                  >
                    <div>
                      <div className="label-mono text-muted-foreground">{r.provider}</div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-primary">
                        {r.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{r.summary}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
                      <span className="font-display font-semibold">
                        ₹{r.price.toLocaleString("en-IN")} {priceSuffix(r)}
                      </span>
                      <span className="text-xs text-muted-foreground">{r.timeline}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)} size="lg" ariaLabel={`Request ${service.name}`}>
          <div className="p-6 sm:p-8">
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              Request {service.name}
            </h2>
            <ServiceRequestForm preselectedService={service} />
          </div>
        </Modal>
      )}

      <SiteFooter />
    </div>
  );
}
