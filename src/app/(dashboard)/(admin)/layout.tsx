import { redirect } from "next/navigation"

import { getProfile } from "@/features/account/api/account.queries"
import { isAdminRole } from "@/shared/lib/auth/is-admin-role"

// Layout
// Second check behind the proxy: the proxy reads the role from the token
// without verifying it, while getProfile() asks the backend, which does.
// getProfile() is memoized per request, so the sidebar's call is reused.
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getProfile()

  if (!isAdminRole(user.role)) {
    redirect("/dashboard")
  }

  return children
}
