"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

import { getAuthToken } from "@/features/auth/utils/token-storage"

type DashboardAuthGuardProps = {
  children: React.ReactNode
}

export function DashboardAuthGuard({ children }: DashboardAuthGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const token = getAuthToken()

    if (!token) {
      setIsAuthorized(false)
      router.replace("/login")
      return
    }

    setIsAuthorized(true)
  }, [pathname, router])

  if (!isAuthorized) {
    return null
  }

  return children
}
