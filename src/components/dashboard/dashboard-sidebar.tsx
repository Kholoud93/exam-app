"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CodeXml,
  FileText,
  GraduationCap,
  LayoutGrid,
  Menu,
  ScrollText,
  UserRound,
  X,
} from "lucide-react"

import { UserMenu } from "@/components/dashboard/user-menu"
import { getProfile } from "@/features/account/services/account.service"
import {
  getAuthUser,
  setAuthUser,
} from "@/features/auth/utils/token-storage"
import { cn } from "@/lib/utils"

function isAdminRole(role: string | undefined) {
  return role === "ADMIN" || role === "SUPER_ADMIN"
}

const STUDENT_NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutGrid,
  },
  {
    href: "/account",
    label: "Account Settings",
    icon: UserRound,
  },
] as const

const ADMIN_NAV_ITEMS = [
  {
    href: "/diplomas",
    label: "Diplomas",
    icon: GraduationCap,
  },
  {
    href: "/exams",
    label: "Exams",
    icon: FileText,
  },
  {
    href: "/account",
    label: "Account Settings",
    icon: UserRound,
  },
  {
    href: "/audit-log",
    label: "Audit Log",
    icon: ScrollText,
  },
] as const

export function DashboardSidebar() {
  const pathname = usePathname()
  const [isAdmin, setIsAdmin] = useState(false)
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  useEffect(() => {
    let isActive = true

    const cachedUser = getAuthUser()
    if (cachedUser) {
      setIsAdmin(isAdminRole(cachedUser.role))
    }

    async function syncRoleFromProfile() {
      try {
        const user = await getProfile()
        if (!isActive) {
          return
        }

        setAuthUser(user)
        setIsAdmin(isAdminRole(user.role))
      } catch {
        if (!isActive) {
          return
        }

        if (!cachedUser) {
          setIsAdmin(false)
        }
      }
    }

    void syncRoleFromProfile()

    return () => {
      isActive = false
    }
  }, [pathname])

  useEffect(() => {
    if (!isMobileNavOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileNavOpen])

  const navItems = isAdmin ? ADMIN_NAV_ITEMS : STUDENT_NAV_ITEMS

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-sidebar-border bg-sidebar px-4 text-sidebar-foreground lg:hidden">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <CodeXml className="size-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-sidebar-primary">
            Exam App
          </span>
        </div>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60"
          aria-expanded={isMobileNavOpen}
          aria-controls="dashboard-sidebar"
          aria-label={isMobileNavOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsMobileNavOpen((open) => !open)}
        >
          {isMobileNavOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {isMobileNavOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close navigation overlay"
          onClick={() => setIsMobileNavOpen(false)}
        />
      ) : null}

      <aside
        id="dashboard-sidebar"
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex h-dvh w-[min(248px,85vw)] shrink-0 flex-col border-e border-sidebar-border bg-sidebar px-5 py-8 text-sidebar-foreground transition-transform duration-200 lg:sticky lg:z-auto lg:w-[248px] lg:translate-x-0",
          isMobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="space-y-2 px-1">
          <p className="text-[2rem] font-black leading-none tracking-tight text-white">
            ELEVATE
          </p>
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <CodeXml className="size-4" aria-hidden="true" />
            </span>
            <span className="text-base font-semibold text-sidebar-primary">
              Exam App
            </span>
          </div>
        </div>

        <nav aria-label="Dashboard" className="mt-14 flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`)

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsMobileNavOpen(false)}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-sidebar-border pt-5">
          <UserMenu />
        </div>
      </aside>
    </>
  )
}
