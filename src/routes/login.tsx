import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in — TechKnowHub" }] }),
  component: () => (
    <ComingSoon
      eyebrow="Log in"
      title="Sign-in launching soon."
      description="Auth ships with the backend phase. In the meantime, browse the platform and join the waitlist."
    />
  ),
});
