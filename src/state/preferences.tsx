import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

export type Locale = "en" | "pt";
export type ThemeChoice = "system" | "dark" | "light";
export type ResolvedTheme = "dark" | "light";

interface PreferencesContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  theme: ThemeChoice;
  resolvedTheme: ResolvedTheme;
  setTheme: (next: ThemeChoice) => void;
  cycleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem("ph-locale");
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // ignore storage restriction
  }
  return "en";
}

function readInitialTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem("ph-theme");
    if (saved === "dark" || saved === "light" || saved === "system") return saved;
  } catch {
    // ignore storage restriction
  }
  return "system";
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [theme, setThemeState] = useState<ThemeChoice>(readInitialTheme);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    try {
      localStorage.setItem("ph-locale", locale);
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    if (theme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme;
    }
    try {
      localStorage.setItem("ph-theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? "light" : "dark");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === "en" ? "pt" : "en"));
  const setTheme = (next: ThemeChoice) => setThemeState(next);
  const cycleTheme = () =>
    setThemeState((prev) => (prev === "system" ? "dark" : prev === "dark" ? "light" : "system"));

  return (
    <PreferencesContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        theme,
        resolvedTheme,
        setTheme,
        cycleTheme,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
