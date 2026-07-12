import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — TechKnowHub" }, { name: "description", content: "Get in touch with the TechKnowHub team in Hyderabad." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Contact"
      title="We reply within one business day."
      description="The contact form launches with the backend phase. Meanwhile, you can reach us at hello@techknowhub.in."
    />
  ),
});
