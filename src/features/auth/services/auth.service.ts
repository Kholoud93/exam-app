import { axiosInstance } from "@/lib/axios";
import type { LoginRequest, LoginResponse, SendEmailVerificationRequest, SendEmailVerificationResponse, ConfirmEmailVerificationRequest, ConfirmEmailVerificationResponse } from "../types/auth.types";
import { isAxiosError } from "axios";

export async function login(data: LoginRequest) {
  try {
    const response = await axiosInstance.post<LoginResponse>("/api/auth/login", data)
    return response.data
  } catch (error) {
      if (isAxiosError(error)) {
          const status = error.response?.status;

          if (status === 401) {
              throw new Error("Invalid username or password");
          }

          if (status === 403) {
              throw new Error("Email not verified");
          }
      }

      throw new Error("Something went wrong");
  }
}




export async function sendEmailVerification(
  data: SendEmailVerificationRequest
) {
  try {
    const response = await axiosInstance.post<SendEmailVerificationResponse>(
      "/api/auth/send-email-verification",
      data
    )

    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error("Invalid email address")
      }
    }

    throw new Error("Something went wrong")
  }
}


export async function confirmEmailVerification(data: ConfirmEmailVerificationRequest) {
  try {
    const response = await axiosInstance.post<ConfirmEmailVerificationResponse>(
      "/api/auth/confirm-email-verification",
      data
    )
    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error("Invalid verification code")
      }
    }
    throw new Error("Something went wrong")
  }
}