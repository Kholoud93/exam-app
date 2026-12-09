"use server"

import { getAccessToken } from "@/shared/lib/auth/get-access-token"

// Types
type UploadImageResponse = {
  url?: string
  payload?: {
    url?: string
  }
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
