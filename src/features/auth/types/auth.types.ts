export type LoginRequest = {
  username: string
  password: string
}

export type AuthUser = {
  id: string
  username: string
  email: string
  phone: string
  firstName: string
  lastName: string
  profilePhoto: string
  emailVerified: boolean
  phoneVerified: boolean
  role: string
  createdAt: string
  updatedAt: string
}

export type LoginResponse = {
  user: AuthUser
  token: string
}

export type SendEmailVerificationRequest = {
  email: string
}

export type SendEmailVerificationResponse = {
  message: string
  code: string
}

export type ConfirmEmailVerificationRequest = {
  email: string
  code: string
}

export type ConfirmEmailVerificationResponse = {
  message: string
}

export type RegisterRequest = {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  phone?: string
}

export type RegisterResponse = {
  user: AuthUser
  token: string
}

export type ForgotPasswordRequest = {
  email: string
  redirectUrl?: string
}

export type ForgotPasswordResponse = {
  message: string
  resetToken?: string
}

export type ResetPasswordRequest = {
  token: string
  newPassword: string
  confirmPassword: string
}

export type ResetPasswordResponse = {
  message: string
}
