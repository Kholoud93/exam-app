"use server"

import { cookies } from "next/headers"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"

// Types
type UploadImageResponse = {
  url?: string
  payload?: {
    url?: string
  }
}

// Helpers
async function getAccessToken() {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

  if (!token) {
    throw new Error("Unauthorized")
  }

  return token
}

// API
export async function uploadImage(formData: FormData): Promise<string> {
  const file = formData.get("image")

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Invalid image file")
  }

  const token = await getAccessToken()
  const baseUrl = process.env.NEXT_PUBLIC_API_URL

  if (!baseUrl) {
    throw new Error("Failed to upload image")
  }

  const uploadFormData = new FormData()
  uploadFormData.append("image", file)

  const response = await fetch(`${baseUrl}/api/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: uploadFormData,
  })

  if (response.status === 401) {
    throw new Error("Unauthorized")
  }

  if (response.status === 400) {
    throw new Error("Invalid image file")
  }

  if (!response.ok) {
    throw new Error("Failed to upload image")
  }

  const data = (await response.json()) as UploadImageResponse
  const url = data.url ?? data.payload?.url

  if (!url) {
    throw new Error("Failed to upload image")
  }

  return url
}
