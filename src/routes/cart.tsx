import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — TechKnowHub" }] }),
  component: () => (
    <ComingSoon
      eyebrow="Cart"
      title="Your cart is empty."
      description="Browse the marketplace to add templates and resources. Checkout unlocks in the backend phase."
    />
  ),
});
