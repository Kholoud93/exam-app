"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CodeXml,
  FileText,
  GraduationCap,
  LayoutGrid,
  ScrollText,
  UserRound,
} from "lucide-react"

import { UserMenu } from "@/components/dashboard/user-menu"
import { getAuthUser } from "@/features/auth/utils/token-storage"
import { cn } from "@/lib/utils"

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

  useEffect(() => {
    const role = getAuthUser()?.role
    setIsAdmin(role === "ADMIN" || role === "SUPER_ADMIN")
  }, [])

  const navItems = isAdmin ? ADMIN_NAV_ITEMS : STUDENT_NAV_ITEMS

  return (
    <aside className="sticky top-0 flex h-dvh w-[248px] shrink-0 flex-col border-e border-sidebar-border bg-sidebar px-5 py-8 text-sidebar-foreground">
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
  )
}
