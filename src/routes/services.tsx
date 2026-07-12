import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Eco Solutions — TechKnowHub Services" }, { name: "description", content: "End-to-end services from launch and legal to interiors and fit-outs — delivered by our in-house team or vetted partners." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Eco Solutions"
      title="Services from idea to execution."
      description="9 categories, 27 services. Delivered by our in-house team or verified partners, with TechKnowHub as your single point of accountability."
    />
  ),
});
