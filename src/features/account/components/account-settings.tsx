"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"

import { AccountPasswordForm } from "@/features/account/components/account-password-form"
import { AccountProfileForm } from "@/features/account/components/account-profile-form"
import { AccountSettingsHeader } from "@/features/account/components/account-settings-header"
import { AccountSideNav } from "@/features/account/components/account-side-nav"
import type { AuthUser } from "@/features/auth/types/auth.types"

// Modals
const ChangeEmailModal = dynamic(() =>
  import("@/features/account/components/change-email-modal").then(
    (mod) => mod.ChangeEmailModal
  )
)
const ChangeEmailOtpModal = dynamic(() =>
  import("@/features/account/components/change-email-otp-modal").then(
    (mod) => mod.ChangeEmailOtpModal
  )
)
const DeleteAccountModal = dynamic(() =>
  import("@/features/account/components/delete-account-modal").then(
    (mod) => mod.DeleteAccountModal
  )
)

// Types
type AccountTab = "profile" | "password"
type EmailModalStep = "closed" | "email" | "otp"
type AccountSettingsProps = {
  user: AuthUser
}

// Component
export function AccountSettings({ user }: AccountSettingsProps) {
  const router = useRouter()

  // State
  const [activeTab, setActiveTab] = useState<AccountTab>("profile")
  const [emailModalStep, setEmailModalStep] = useState<EmailModalStep>("closed")
  const [pendingEmail, setPendingEmail] = useState("")
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [profileFormKey, setProfileFormKey] = useState(0)

  // Render
  return (
    <>
      <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
        <div className="space-y-5">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>Account</li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">
                {activeTab === "profile" ? "Profile" : "Change Password"}
              </li>
            </ol>
          </nav>

          <AccountSettingsHeader />

          <div className="flex flex-col gap-6 sm:flex-row">
            <AccountSideNav
              activeTab={activeTab}
              onChangeTab={setActiveTab}
            />

            <div className="min-w-0 flex-1">
              {activeTab === "profile" ? (
                <AccountProfileForm
                  key={profileFormKey}
                  user={user}
                  onChangeEmail={() => setEmailModalStep("email")}
                  onDeleteAccount={() => setIsDeleteOpen(true)}
                />
              ) : (
                <AccountPasswordForm />
              )}
            </div>
          </div>
        </div>
      </div>

      {emailModalStep === "email" ? (
        <ChangeEmailModal
          onClose={() => setEmailModalStep("closed")}
          onNext={(email) => {
            setPendingEmail(email)
            setEmailModalStep("otp")
          }}
        />
      ) : null}

      {emailModalStep === "otp" ? (
        <ChangeEmailOtpModal
          email={pendingEmail}
          onClose={() => setEmailModalStep("closed")}
          onEdit={() => setEmailModalStep("email")}
          onVerified={() => {
            setEmailModalStep("closed")
            setProfileFormKey((current) => current + 1)
          }}
        />
      ) : null}

      {isDeleteOpen ? (
        <DeleteAccountModal
          onClose={() => setIsDeleteOpen(false)}
          onConfirm={() => {
            setIsDeleteOpen(false)
            router.push("/login")
          }}
        />
      ) : null}
    </>
  )
}
