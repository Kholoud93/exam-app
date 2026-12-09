import { AccountSettings } from "@/features/account/components/account-settings"
import {getProfile} from "@/features/account/api/account.queries"
// Page
export default async function AccountPage() {
  const user = await getProfile()
  return <AccountSettings user={user} />
}
