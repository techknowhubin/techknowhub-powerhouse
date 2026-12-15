import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider, useTheme } from "../components/theme-provider";
import { AuthProvider, useAuth } from "../lib/auth-context";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="label-mono text-primary">404</div>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try again or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TechKnowHub — The Powerhouse of Startups and Businesses" },
      {
        name: "description",
        content:
          "One ecosystem for Indian founders: share ideas, meet your people at partner venues, and get the services, templates and tools to build.",
      },
      { name: "author", content: "TechKnowHub" },
      { name: "theme-color", content: "#2B5CE6" },
      { property: "og:title", content: "TechKnowHub — The Powerhouse of Startups and Businesses" },
      {
        property: "og:description",
        content:
          "One ecosystem for Indian founders: share ideas, meet your people at partner venues, and get the services, templates and tools to build.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TechKnowHub — The Powerhouse of Startups and Businesses" },
      { name: "twitter:description", content: "One ecosystem for Indian founders: share ideas, meet your people at partner venues, and get the services, templates and tools to build." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a817fab1-4907-4b62-a55d-7137913b3dd8/id-preview-d74e8493--550ac646-e4dc-439b-84c5-7d0f4c4ea100.lovable.app-1783825332817.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a817fab1-4907-4b62-a55d-7137913b3dd8/id-preview-d74e8493--550ac646-e4dc-439b-84c5-7d0f4c4ea100.lovable.app-1783825332817.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RouteGate({ children }: { children: ReactNode }) {
  const { settings } = useTheme();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isAdmin = user?.app_metadata?.role === "admin";

  const bypassMaintenance =
    isAdmin || pathname.startsWith("/admin") || pathname.startsWith("/login") || pathname.startsWith("/reset-password");

  if (settings.maintenance_mode && !bypassMaintenance) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
        <div className="max-w-md rounded-3xl border border-border bg-surface p-8 text-center shadow-card">
          <span className="label-mono text-primary">{settings.site_name}</span>
          <h1 className="mt-2 font-display text-2xl font-semibold">Scheduled Maintenance</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We are updating the platform and will be back online shortly. Need urgent help? Reach us at{" "}
            <a href={`mailto:${settings.contact_email}`} className="text-primary underline">
              {settings.contact_email}
            </a>
            .
          </p>
          <div className="mt-6">
            <Link to="/login" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              Operator Sign in →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pillarDisabled =
    !isAdmin &&
    ((!settings.enable_network &&
      (pathname.startsWith("/network") || pathname.startsWith("/members") || pathname.startsWith("/venues"))) ||
      (!settings.enable_marketplace && (pathname.startsWith("/marketplace") || pathname.startsWith("/cart"))) ||
      (!settings.enable_services && pathname.startsWith("/services")) ||
      (!settings.enable_tools && pathname.startsWith("/tools")) ||
      (!settings.enable_membership && pathname.startsWith("/membership")));

  if (pillarDisabled) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
        <div className="max-w-md rounded-3xl border border-border bg-surface p-8 text-center shadow-card">
          <span className="label-mono text-primary">Temporarily Unavailable</span>
          <h1 className="mt-2 font-display text-2xl font-semibold">This section is currently paused</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Please check back soon or explore other parts of {settings.site_name}.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
          >
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <RouteGate>
            <Outlet />
          </RouteGate>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
