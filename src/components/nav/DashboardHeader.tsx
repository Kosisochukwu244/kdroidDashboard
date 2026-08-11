import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/auth/SignOutButton";

/**
 * Persistent dashboard header: brand + farm name on the left, a personal
 * "Welcome, {name}" and sign-out on the right. Sticky so it stays reachable
 * while scrolling on a phone.
 */
export function DashboardHeader({
  farmName,
  fullName,
}: {
  farmName: string;
  fullName: string;
}) {
  const firstName = fullName.trim().split(/\s+/)[0] || "Farmer";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Logo className="text-xl lg:hidden" />
          <div className="hidden min-w-0 lg:block">
            <p className="text-sm font-semibold uppercase tracking-wide text-base-content/50">
              Your farm
            </p>
            <p className="truncate text-2xl font-extrabold tracking-tight text-base-content">
              {farmName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="text-right">
            <p className="text-base font-bold leading-tight text-base-content sm:text-lg">
              <span className="hidden font-semibold text-base-content/60 sm:inline">
                Welcome,{" "}
              </span>
              {firstName}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-content"
          >
            {initial}
          </div>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
