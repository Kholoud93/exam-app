"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { LayoutGrid, LogOut, MoreVertical, User } from "lucide-react"

import { clearAuthCookie } from "@/features/auth/actions/auth-session"
import { clearAuthToken } from "@/features/auth/utils/token-storage"

export function UserMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [open])

  return (
    <div ref={menuRef} className="relative">
      {open ? (
        <div
          role="menu"
          className="absolute bottom-full start-0 z-20 mb-3 w-44 overflow-hidden rounded-xl border border-border/80 bg-background py-1 shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
        >
          <Link
            href="/account"
            role="menuitem"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
            onClick={() => setOpen(false)}
          >
            <User className="size-4 text-muted-foreground" aria-hidden="true" />
            Account
          </Link>
          <Link
            href="/dashboard"
            role="menuitem"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
            onClick={() => setOpen(false)}
          >
            <LayoutGrid
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            Dashboard
          </Link>
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-destructive transition-colors hover:bg-muted"
            onClick={async () => {
              await clearAuthCookie()
              clearAuthToken()
              setOpen(false)
              window.location.assign("/login")
            }}
          >
            <LogOut className="size-4" aria-hidden="true" />
            Logout
          </button>
        </div>
      ) : null}

      <div className="flex items-center gap-2.5">
        <Image
          src="/avatars/user.png"
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-[4px] object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-sm font-semibold text-white">
            Firstname
          </p>
          <p className="truncate font-mono text-[11px] text-sidebar-foreground/65">
            user-email@example.com
          </p>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-md p-1 text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          aria-label="Open profile menu"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((current) => !current)}
        >
          <MoreVertical className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
