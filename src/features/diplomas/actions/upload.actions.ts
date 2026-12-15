"use server"

import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

// Types
type UploadImageResponse = {
  url?: string
  payload?: {
    url?: string
  }
}

// API
async function uploadImageOrThrow(formData: FormData): Promise<string> {
  const file = formData.get("image")

  if (!(file instanceof File) || file.size === 0) {
    throw new ActionError("Invalid image file")
  }

  const token = await getAccessToken()
  const baseUrl = process.env.API_URL

  if (!baseUrl) {
    throw new ActionError("Failed to upload image")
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
    throw new ActionError("Unauthorized")
  }

  if (response.status === 400) {
    throw new ActionError("Invalid image file")
  }

  if (!response.ok) {
    throw new ActionError("Failed to upload image")
  }

  const data = (await response.json()) as UploadImageResponse
  const url = data.url ?? data.payload?.url

  if (!url) {
    throw new ActionError("Failed to upload image")
  }

  return url
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function uploadImage(formData: FormData) {
  return runAction(() => uploadImageOrThrow(formData))
}
