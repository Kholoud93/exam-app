import type { AuthUser } from "@/features/auth/types/auth.types"

// Types
export type GetProfileResponse = {
  user: AuthUser
}

export type UpdateProfileRequest = {
  firstName?: string
  lastName?: string
  profilePhoto?: string
  phone?: string
}

export type UpdateProfileResponse = {
  user: AuthUser
}

export type ChangePasswordRequest = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export type ChangePasswordResponse = {
  message: string
}

export type RequestEmailChangeRequest = {
  newEmail: string
}

export type RequestEmailChangeResponse = {
  message: string
  code?: string
}

export type ConfirmEmailChangeRequest = {
  code: string
}

export type ConfirmEmailChangeResponse = {
  message: string
  user: AuthUser
}

export type DeleteAccountResponse = {
  message: string
}
