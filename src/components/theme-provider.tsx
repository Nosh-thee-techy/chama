"use client";

import * as React from "react";

export type AppTheme = "dark" | "light" | "cream";

const ThemeContext = React.createContext<{
  theme: AppTheme;
  setTheme: (t: AppTheme) => void;
  cycleTheme: () => void;
} | null>(null);

function applyThemeClass(t: AppTheme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light", "cream");
  root.classList.add(t);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<AppTheme>("dark");

  React.useEffect(() => {
    const stored = localStorage.getItem("chamaconnect-theme") as AppTheme | null;
    if (stored === "light" || stored === "cream" || stored === "dark") {
      setThemeState(stored);
      applyThemeClass(stored);
    } else {
      applyThemeClass("dark");
    }
  }, []);

  const setTheme = React.useCallback((t: AppTheme) => {
    setThemeState(t);
    localStorage.setItem("chamaconnect-theme", t);
    applyThemeClass(t);
  }, []);

  const cycleTheme = React.useCallback(() => {
    const order: AppTheme[] = ["dark", "light", "cream"];
    const i = order.indexOf(theme);
    setTheme(order[(i + 1) % order.length]!);
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
