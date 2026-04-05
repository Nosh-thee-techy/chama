"use client";

import { useTranslations } from "next-intl";
import {
  Banknote,
  BarChart3,
  ChevronLeft,
  HelpCircle,
  Home,
  LogOut,
  Settings,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/language-switcher";
import { logout } from "@/lib/api/auth";
import type { User } from "@/lib/types";
import type { LucideIcon } from "lucide-react";

type NavItem = { href: string; key: string; icon: LucideIcon; badge?: "loans" };

const navMain: NavItem[] = [
  { href: "/dashboard", key: "dashboard", icon: Home },
  { href: "/chamas", key: "chamas", icon: Users },
  { href: "/contributions", key: "contributions", icon: Wallet },
  { href: "/loans", key: "loans", icon: Banknote, badge: "loans" },
  { href: "/members", key: "members", icon: UserCheck },
];

const navInsights: NavItem[] = [
  { href: "/reports", key: "reports", icon: BarChart3 },
  { href: "/analytics", key: "analytics", icon: TrendingUp },
];

const navAccount: NavItem[] = [
  { href: "/settings", key: "settings", icon: Settings },
  { href: "/help", key: "help", icon: HelpCircle },
];

function NavLink({
  href,
  icon: Icon,
  label,
  collapsed,
  active,
  badge,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  collapsed: boolean;
  active: boolean;
  badge?: number;
}) {
  const inner = (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200",
        active
          ? "border-l-[3px] border-green-500 bg-green-500/15 font-medium text-green-400"
          : "border-l-[3px] border-transparent text-[#a1a1aa] hover:bg-white/5 hover:text-white",
        collapsed && "justify-center px-2"
      )}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{label}</span>
          {badge !== undefined && badge > 0 && (
            <Badge variant="warning" className="ml-auto">
              {badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{inner}</TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
    );
  }

  return inner;
}

export function DashboardSidebarContent({
  user,
  pendingLoans,
  collapsed,
  onToggleCollapsed,
}: {
  user: User;
  pendingLoans: number;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();

  const initials = `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase();

  const renderGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1">
      {!collapsed && (
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#52525b]">
          {title}
        </p>
      )}
      {items.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          icon={item.icon}
          label={t(item.key)}
          collapsed={collapsed}
          active={pathname === item.href || pathname.startsWith(`${item.href}/`)}
          badge={
            item.badge === "loans" ? pendingLoans : undefined
          }
        />
      ))}
    </div>
  );

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-[#1a1a1a] bg-[#0d0d0d] transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[280px]"
      )}
    >
      <div className="flex items-center gap-2 border-b border-[#1a1a1a] p-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
          <span className="text-lg font-black">C</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">ChamaConnect</p>
            <p className="text-[10px] text-[#52525b]">Kenya</p>
          </div>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="ml-auto hidden lg:flex"
          onClick={onToggleCollapsed}
          aria-label="Collapse sidebar"
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
          />
        </Button>
      </div>

      <div className="flex items-center gap-3 border-b border-[#1a1a1a] p-4">
        <Avatar className="h-10 w-10">
          {user.avatarUrl ? (
            <AvatarImage src={user.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {user.firstName} {user.lastName}
            </p>
            <Badge variant="secondary" className="mt-1 capitalize">
              {user.role}
            </Badge>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto p-3">
        {renderGroup(t("main"), navMain)}
        {renderGroup(t("insights"), navInsights)}
        {renderGroup(t("account"), navAccount)}
      </nav>

      <div className="space-y-3 border-t border-[#1a1a1a] p-3">
        <LanguageSwitcher collapsed={collapsed} />
        <Button
          variant="secondary"
          className="w-full justify-center gap-2"
          onClick={async () => {
            await logout();
            router.replace("/login");
          }}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && t("logout")}
        </Button>
      </div>
    </aside>
  );
}

export function DashboardSidebar({
  user,
  pendingLoans,
}: {
  user: User;
  pendingLoans: number;
}) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="hidden h-full lg:block">
      <DashboardSidebarContent
        user={user}
        pendingLoans={pendingLoans}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
      />
    </div>
  );
}
