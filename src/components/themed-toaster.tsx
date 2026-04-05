"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export function ThemedToaster() {
  const { theme } = useTheme();
  const sonnerTheme = theme === "dark" ? "dark" : "light";

  return (
    <Toaster
      position="top-right"
      richColors
      theme={sonnerTheme}
      toastOptions={{
        classNames: {
          toast:
            "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]",
        },
      }}
    />
  );
}
