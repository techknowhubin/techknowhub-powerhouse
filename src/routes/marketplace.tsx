import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/marketplace")({
  head: () => ({ meta: [{ title: "Marketplace — TechKnowHub" }, { name: "description", content: "Templates, systems, spreadsheets, automation workflows and business plans for Indian founders." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Marketplace"
      title="Ready-to-use resources, launching soon."
      description="Canva templates, Notion systems, financial models, n8n workflows, pitch decks and business plans — free, under ₹99, and full paid licenses."
    />
  ),
});
