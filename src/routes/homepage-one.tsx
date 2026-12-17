import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/homepage-one")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
