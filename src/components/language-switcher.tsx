"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ collapsed }: { collapsed?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const setLocale = (next: "en" | "sw") => {
    router.replace(pathname, { locale: next });
  };

  return (
    <div
      className={cn(
        "flex gap-1 rounded-xl border border-[#2a2a2a] bg-[#0f0f0f] p-1",
        collapsed && "flex-col"
      )}
      role="group"
      aria-label="Language"
    >
      {(["en", "sw"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200",
            locale === l
              ? "bg-green-500 text-black"
              : "text-[#a1a1aa] hover:bg-white/5 hover:text-white"
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
