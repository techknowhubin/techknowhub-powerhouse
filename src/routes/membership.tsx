import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/membership")({
  head: () => ({ meta: [{ title: "Membership — TechKnowHub ID" }, { name: "description", content: "Your TechKnowHub Member ID unlocks partner coworking spaces and cafés, plus presence and meetup features across your city." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Membership · TechKnowHub ID"
      title="One ID. The whole ecosystem."
      description="Get your Member ID and digital card. Access partner venues, see members nearby (opt-in), and request meetups where you already are."
    />
  ),
});
