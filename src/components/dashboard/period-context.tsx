"use client";

import * as React from "react";

export type Period = "week" | "month" | "year";

const PeriodContext = React.createContext<{
  period: Period;
  setPeriod: (p: Period) => void;
} | null>(null);

export function PeriodProvider({ children }: { children: React.ReactNode }) {
  const [period, setPeriod] = React.useState<Period>("month");
  return (
    <PeriodContext.Provider value={{ period, setPeriod }}>
      {children}
    </PeriodContext.Provider>
  );
}

export function usePeriod() {
  const ctx = React.useContext(PeriodContext);
  if (!ctx) throw new Error("usePeriod must be used within PeriodProvider");
  return ctx;
}
