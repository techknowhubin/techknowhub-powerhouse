import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  fetchSiteSettings,
  type SiteSettingsRow,
} from "@/lib/supabase/queries";

type Theme = "light" | "dark";
type Ctx = {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
  settings: SiteSettingsRow;
};

const ThemeContext = createContext<Ctx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useQuery({
    queryKey: ["site_settings"],
    queryFn: fetchSiteSettings,
    initialData: DEFAULT_SITE_SETTINGS,
    staleTime: 60_000,
  });

  // SSR-safe: default light. Read localStorage in effect to avoid hydration mismatch.
  const [theme, setThemeState] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = (typeof window !== "undefined" && window.localStorage.getItem("tkh-theme")) as Theme | null;
    const prefersDark =
      typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;

    let initial: Theme;
    if (!settings.allow_theme_toggle && settings.default_theme !== "system") {
      initial = settings.default_theme as Theme;
    } else if (stored) {
      initial = stored;
    } else if (settings.default_theme === "light" || settings.default_theme === "dark") {
      initial = settings.default_theme;
    } else {
      initial = prefersDark ? "dark" : "light";
    }

    setThemeState(initial);
    setHydrated(true);
  }, [settings.allow_theme_toggle, settings.default_theme]);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    if (settings.allow_theme_toggle) {
      window.localStorage.setItem("tkh-theme", theme);
    }
  }, [theme, hydrated, settings.allow_theme_toggle]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggle = () => {
    if (!settings.allow_theme_toggle) return;
    setThemeState((t) => (t === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme, settings }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
