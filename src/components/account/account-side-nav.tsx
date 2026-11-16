"use client"

import { LockKeyhole, LogOut, UserRound } from "lucide-react"

import { clearAuthToken } from "@/features/auth/utils/token-storage"
import { cn } from "@/lib/utils"

type AccountTab = "profile" | "password"

type AccountSideNavProps = {
  activeTab: AccountTab
  onChangeTab: (tab: AccountTab) => void
}

export function AccountSideNav({
  activeTab,
  onChangeTab,
}: AccountSideNavProps) {
  return (
    <aside className="flex w-full flex-col justify-between gap-6 border-e border-border/60 pe-4 sm:w-48">
      <nav aria-label="Account sections" className="space-y-2">
        <button
          type="button"
          onClick={() => onChangeTab("profile")}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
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
            "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            activeTab === "password"
              ? "bg-primary/10 text-primary"
              : "text-foreground hover:bg-muted"
          )}
          aria-current={activeTab === "password" ? "page" : undefined}
        >
          <LockKeyhole className="size-4" aria-hidden="true" />
          Change Password
        </button>
      </nav>

      <button
        type="button"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-destructive/10 px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/15"
        onClick={() => {
          clearAuthToken()
          window.location.assign("/login")
        }}
      >
        <LogOut className="size-4" aria-hidden="true" />
        Logout
      </button>
    </aside>
  )
}
