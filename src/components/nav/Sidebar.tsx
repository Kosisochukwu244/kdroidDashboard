"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./navItems";
import { clsx } from "@/lib/clsx";

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

/** Small red count badge for the "Needs Attention" item. */
function AttentionBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="badge badge-error badge-sm ml-auto h-6 min-w-6 rounded-full px-2 text-sm font-bold text-error-content">
      {count}
    </span>
  );
}

/** Desktop left sidebar. Hidden on small screens (replaced by the tab bar). */
export function Sidebar({ attentionCount }: { attentionCount: number }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="flex h-full flex-col gap-2 p-4"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={clsx(
              "flex items-center gap-3 rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors",
              "min-h-12", // comfortable tap target
              active
                ? "bg-primary text-primary-content shadow-sm"
                : "text-base-content/75 hover:bg-base-200 hover:text-base-content",
            )}
          >
            <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
            {item.href === "/dashboard/attention" && (
              <AttentionBadge count={attentionCount} />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
