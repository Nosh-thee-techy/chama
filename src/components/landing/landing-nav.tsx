"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTheme } from "@/components/theme-provider";

export function LandingNav() {
  const [open, setOpen] = useState(false);
  const { toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[#1a1a1a]/80 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
            C
          </span>
          ChamaConnect
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 text-sm text-[#a1a1aa] md:flex">
          <Link href="/#features" className="hover:text-white">
            Home
          </Link>
          <Link href="/#features" className="hover:text-white">
            Features
          </Link>
          <Link href="/#pricing" className="hover:text-white">
            Pricing
          </Link>
          <span className="cursor-default hover:text-white">Company</span>
        </nav>
        <div className="ml-auto hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Button type="button" variant="ghost" size="sm" onClick={toggle}>
            Theme
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get Started</Link>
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
        <div className="border-t border-[#1a1a1a] bg-[#0a0a0a] px-4 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/login" onClick={() => setOpen(false)}>
              Sign In
            </Link>
            <Link href="/register" onClick={() => setOpen(false)}>
              Get Started
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
