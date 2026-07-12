import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/tools")({
  head: () => ({ meta: [{ title: "Tools Directory — TechKnowHub" }, { name: "description", content: "Curated tools across design, marketing, finance, dev, HR, ops and AI for Indian small businesses." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Tools directory"
      title="The stack we actually recommend."
      description="30+ hand-picked tools across 10 categories, with pricing model and best-for filters, honest reviews, and clear affiliate disclosure."
    />
  ),
});
