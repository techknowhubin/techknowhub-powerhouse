import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/venues")({
  head: () => ({ meta: [{ title: "Partner Venues — TechKnowHub" }, { name: "description", content: "Coworking spaces and partner cafés where TechKnowHub members meet, check in, and connect city by city." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Partner venues"
      title="Coworking spaces & cafés, city by city."
      description="Check in, see who's around, and request meetups at partner venues — starting with Hyderabad, Bangalore, Vijayawada and Visakhapatnam."
    />
  ),
});
