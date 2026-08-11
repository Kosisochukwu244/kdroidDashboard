"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./navItems";
import { clsx } from "@/lib/clsx";

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * Fixed bottom tab bar for mobile. Large tap targets (each tab is ≥64px tall,
 * full-width divided), the primary way farmers move around on a phone.
 */
export function MobileTabBar({ attentionCount }: { attentionCount: number }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-base-300 bg-base-100/95 backdrop-blur lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "relative flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-sm font-semibold transition-colors",
                  active ? "text-primary" : "text-base-content/60",
                )}
              >
                <span className="relative">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                  {item.href === "/dashboard/attention" && attentionCount > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 text-xs font-bold text-error-content">
                      {attentionCount}
                    </span>
                  )}
                </span>
                <span>{item.shortLabel}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-1 rounded-full bg-primary"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
