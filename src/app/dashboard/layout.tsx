import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getDashboardData, attentionRecords } from "@/lib/data";
import { Logo } from "@/components/Logo";
import { Sidebar } from "@/components/nav/Sidebar";
import { MobileTabBar } from "@/components/nav/MobileTabBar";
import { DashboardHeader } from "@/components/nav/DashboardHeader";

/**
 * Authenticated shell for everything under /dashboard.
 *
 * The middleware already redirects unauthenticated visitors, but we re-check
 * here (defense in depth) and use the session to personalize the header. Layout
 * is a desktop left sidebar + a mobile bottom tab bar, so it's fully usable on
 * a phone.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let fullName = "Farmer";

  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/login");
    fullName =
      (user.user_metadata?.full_name as string | undefined)?.trim() || "Farmer";
  }

  // Farm name for the header + diseased count for the nav badge. Uses the
  // deduped latest-per-plant view so the badge matches the attention page.
  const { farm, latestPerPlant } = await getDashboardData();
  const farmName = farm?.name ?? "Your Farm";
  const attentionCount = attentionRecords(latestPerPlant).length;

  return (
    <div className="flex min-h-dvh bg-base-200/40">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col border-r border-base-300 bg-base-100 lg:flex">
        <div className="flex h-20 items-center border-b border-base-300 px-6">
          <Logo className="text-2xl" />
        </div>
        <div className="flex-1 overflow-y-auto">
          <Sidebar attentionCount={attentionCount} />
        </div>
        <div className="border-t border-base-300 p-4 text-sm text-base-content/50">
          Kdroid autonomous scouting
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader farmName={farmName} fullName={fullName} />
        <main className="flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <MobileTabBar attentionCount={attentionCount} />
    </div>
  );
}
