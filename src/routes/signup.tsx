import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Join TechKnowHub" }, { name: "description", content: "Create your account and get your TechKnowHub Member ID." }] }),
  component: () => (
    <ComingSoon
      eyebrow="Join the ecosystem"
      title="Get your Member ID."
      description="Sign-up opens with the backend phase. You'll receive a unique Member ID (e.g. TKH-TG-HYD-00127) and your digital card, instantly."
    />
  ),
});
