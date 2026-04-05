"use client";

import { useCallback, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTheme } from "@/components/theme-provider";

export function LandingNav() {
  const [open, setOpen] = useState(false);
  const { cycleTheme, theme } = useTheme();
  const tt = useTranslations("theme");
  const tc = useTranslations("common");

  const onThemeClick = useCallback(() => {
    cycleTheme();
  }, [cycleTheme]);

  const themeName = tt(theme);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-muted)] bg-[var(--header-bg)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-[var(--foreground)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-green-soft)] text-green-600 dark:text-green-400">
            C
          </span>
          {tc("brand")}
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
          <Link href="/#features" className="hover:text-[var(--foreground)]">
            Home
          </Link>
          <Link href="/#features" className="hover:text-[var(--foreground)]">
            Features
          </Link>
          <Link href="/#pricing" className="hover:text-[var(--foreground)]">
            Pricing
          </Link>
          <span className="cursor-default hover:text-[var(--foreground)]">
            Company
          </span>
        </nav>
        <div className="ml-auto hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onThemeClick}
            title={tt("cycle", { name: themeName })}
          >
            {themeName}
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/login" prefetch>
              {tc("signIn")}
            </Link>
          </Button>
          <Button asChild>
            <Link href="/register" prefetch>
              {tc("getStarted")}
            </Link>
          </Button>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-[var(--border-muted)] bg-[var(--background)] px-4 py-6 md:hidden">
          <div className="flex flex-col gap-4 text-[var(--foreground)]">
            <Link href="/login" onClick={() => setOpen(false)}>
              {tc("signIn")}
            </Link>
            <Link href="/register" onClick={() => setOpen(false)}>
              {tc("getStarted")}
            </Link>
            <Button type="button" variant="outline" size="sm" onClick={onThemeClick}>
              {themeName}
            </Button>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
