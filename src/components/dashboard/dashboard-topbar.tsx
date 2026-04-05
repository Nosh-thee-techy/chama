"use client";

import { useTranslations } from "next-intl";
import {
  Bell,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { Link, useRouter } from "@/i18n/navigation";
import { CommandPalette } from "@/components/dashboard/command-palette";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { DashboardSidebarContent } from "@/components/dashboard/dashboard-sidebar";
import type { User } from "@/lib/types";

type Period = "week" | "month" | "year";

export function DashboardTopbar({
  title,
  breadcrumbs,
  user,
  pendingLoans,
  unreadNotifications,
  period,
  onPeriodChange,
}: {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  user: User;
  pendingLoans: number;
  unreadNotifications: number;
  period: Period;
  onPeriodChange: (p: Period) => void;
}) {
  const t = useTranslations("common");
  const ta = useTranslations("aria");
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const initials = `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-50 flex h-16 items-center gap-3 border-b border-[#1a1a1a] bg-[#0a0a0a]/80 px-3 backdrop-blur-xl md:px-6">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={ta("openMenu")}
          onClick={() => setMobileMenu(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-lg font-bold tracking-tight md:text-xl">
              {title}
            </h1>
            {breadcrumbs?.map((b, i) => (
              <span key={i} className="text-sm text-[#52525b]">
                / {b.label}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden md:block relative w-96 max-w-[40vw]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
          <Input
            readOnly
            onFocus={() => setCmdOpen(true)}
            onClick={() => setCmdOpen(true)}
            placeholder={t("searchPlaceholder")}
            className="cursor-pointer pl-10"
            aria-label={ta("commandPalette")}
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={ta("commandPalette")}
          onClick={() => setMobileSearch((s) => !s)}
        >
          <Search className="h-5 w-5" />
        </Button>

        <div
          className={cn(
            "hidden items-center gap-1 rounded-full border border-[#2a2a2a] bg-[#111] p-1 md:flex",
            "flex-wrap"
          )}
          role="group"
          aria-label="Period"
        >
          {(
            [
              ["week", t("wiki"), t("week")],
              ["month", t("mwezi"), t("month")],
              ["year", t("mwaka"), t("year")],
            ] as const
          ).map(([key, short, long]) => (
            <button
              key={key}
              type="button"
              onClick={() => onPeriodChange(key)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                period === key
                  ? "bg-green-500 text-black"
                  : "text-[#a1a1aa] hover:bg-white/5"
              )}
            >
              <span className="hidden sm:inline">{long}</span>
              <span className="sm:hidden">{short}</span>
            </button>
          ))}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggle}
          aria-label="Theme"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5 text-amber-300" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={ta("notifications")}
        >
          <Bell className="h-5 w-5" />
          {unreadNotifications > 0 && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-green-500" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={ta("messages")}
        >
          <MessageCircle className="h-5 w-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              aria-label="User menu"
            >
              <Avatar className="h-9 w-9">
                {user.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl} alt="" />
                ) : null}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col gap-1">
                <span>
                  {user.firstName} {user.lastName}
                </span>
                <Badge variant="secondary" className="w-fit capitalize">
                  {user.role}
                </Badge>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/login")}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {mobileSearch && (
        <div className="border-b border-[#1a1a1a] bg-[#0a0a0a] p-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
            <Input
              placeholder={t("searchPlaceholder")}
              className="pl-10"
              onFocus={() => {
                setCmdOpen(true);
                setMobileSearch(false);
              }}
            />
          </div>
        </div>
      )}

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />

      <Sheet open={mobileMenu} onOpenChange={setMobileMenu}>
        <SheetContent side="left" className="w-[280px] border-[#2a2a2a] p-0">
          <DashboardSidebarContent
            user={user}
            pendingLoans={pendingLoans}
            collapsed={false}
            onToggleCollapsed={() => {}}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
