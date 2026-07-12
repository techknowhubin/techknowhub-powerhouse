import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/network")({
  head: () => ({ meta: [{ title: "Network — TechKnowHub Ideas Hub" }, { name: "description", content: "Share startup and business ideas. Find your people online and at partner venues across India." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Network · Ideas Hub"
      title="The Ideas Hub is coming next."
      description="Post startup and business ideas, express interest, request intros, and meet fellow members at partner venues in your city."
    />
  ),
});
