import type { AuthUser } from "@/features/auth/types/auth.types"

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
