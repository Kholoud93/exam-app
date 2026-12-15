import type { Metadata } from "next"

import { AccountSettings } from "@/features/account/components/account-settings"
import { getProfile } from "@/features/account/api/account.queries"

// Metadata
export const metadata: Metadata = {
  title: "Account Settings",
}

// Page
export default async function AccountPage() {
  const user = await getProfile()
  return <AccountSettings user={user} />
}
