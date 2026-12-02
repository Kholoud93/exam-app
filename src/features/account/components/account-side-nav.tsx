"use client"

import { useRouter } from "next/navigation"
import { LockKeyhole, LogOut, UserRound } from "lucide-react"

import { clearAuthCookie } from "@/features/auth/actions/auth-session"
import { clearAuthToken } from "@/features/auth/utils/token-storage"
import { cn } from "@/lib/utils"

// Types
type AccountTab = "profile" | "password"

// Props
type AccountSideNavProps = {
  activeTab: AccountTab
  onChangeTab: (tab: AccountTab) => void
}

// Component
export function AccountSideNav({
  activeTab,
  onChangeTab,
}: AccountSideNavProps) {
  const router = useRouter()

  // Render
  return (
    <aside className="flex w-full flex-col justify-between gap-4 border-b border-border/60 pb-4 sm:w-48 sm:gap-6 sm:border-b-0 sm:border-e sm:pb-0 sm:pe-4">
      <nav
        aria-label="Account sections"
        className="flex gap-2 sm:flex-col sm:space-y-2 sm:gap-0"
      >
        <button
          type="button"
          onClick={() => onChangeTab("profile")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:w-full sm:justify-start",
            activeTab === "profile"
              ? "bg-primary/10 text-primary"
              : "text-foreground hover:bg-muted"
          )}
          aria-current={activeTab === "profile" ? "page" : undefined}
        >
          <UserRound className="size-4" aria-hidden="true" />
          Profile
        </button>
        <button
          type="button"
          onClick={() => onChangeTab("password")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:w-full sm:justify-start",
            activeTab === "password"
              ? "bg-primary/10 text-primary"
              : "text-foreground hover:bg-muted"
          )}
          aria-current={activeTab === "password" ? "page" : undefined}
        >
          <LockKeyhole className="size-4" aria-hidden="true" />
          <span className="sm:hidden">Password</span>
          <span className="hidden sm:inline">Change Password</span>
        </button>
      </nav>

      <button
        type="button"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-destructive/10 px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/15 sm:w-auto"
        onClick={async () => {
          await clearAuthCookie()
          clearAuthToken()
          router.push("/login")
        }}
      >
        <LogOut className="size-4" aria-hidden="true" />
        Logout
      </button>
    </aside>
  )
}
