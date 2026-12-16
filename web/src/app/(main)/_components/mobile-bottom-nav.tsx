"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Bug, LayoutDashboard, type LucideIcon, Menu, MessageSquare, Target } from "lucide-react";

import { useSidebar } from "@/components/ui/sidebar";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";

interface BottomNavItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

// The most used pages on a phone; everything else stays reachable through "More", which opens the sidebar sheet.
const ITEMS: BottomNavItem[] = [
  { title: t("Dashboard"), url: "/dashboard", icon: LayoutDashboard },
  { title: t("Tasks"), url: "/function/tasks", icon: Target },
  { title: t("Findings"), url: "/function/findings", icon: Bug },
  { title: t("Chat"), url: "/chat", icon: MessageSquare },
];

function isActive(pathname: string, url: string) {
  const p = pathname.replace(/\/+$/, "");
  return p === url || p.startsWith(`${url}/`);
}

// MobileBottomNav is a thumb-reachable tab bar shown below the md breakpoint. Its height is
// --mobile-nav-h (globals.css), which the layout reserves at the bottom of the page.
export function MobileBottomNav() {
  const pathname = usePathname();
  const { openMobile, setOpenMobile } = useSidebar();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="grid h-14 grid-cols-5">
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.url);
          return (
            <li key={item.url} className="flex">
              <Link
                href={item.url}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground transition-colors",
                  active && "font-medium text-foreground",
                )}
              >
                <item.icon className={cn("size-5", active && "text-primary")} />
                <span className="max-w-full truncate px-1">{item.title}</span>
              </Link>
            </li>
          );
        })}
        <li className="flex">
          <button
            type="button"
            onClick={() => setOpenMobile(!openMobile)}
            aria-expanded={openMobile}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground transition-colors",
              openMobile && "font-medium text-foreground",
            )}
          >
            <Menu className="size-5" />
            <span className="max-w-full truncate px-1">{t("More")}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
