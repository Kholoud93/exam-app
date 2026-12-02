import { ResetPasswordForm } from "@/features/auth/components/reset-password-form"

// Types
type ResetPasswordPageProps = {
  searchParams: Promise<{
    token?: string
  }>
}

// Page
export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams

  return <ResetPasswordForm token={params.token ?? ""} />
}
