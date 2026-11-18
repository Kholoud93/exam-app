"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/lib/axios"

import type {
  DiplomaApi,
  GetDiplomaByIdResponse,
  GetDiplomasPayload,
  GetDiplomasResponse,
} from "../types/diploma.types"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"


async function getAccessToken() {
    const cookieStore = await cookies()
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

    if (!token) {
        throw new Error("Unauthorized")
    }

    return token
}


type GetDiplomasParams = {
    page?: number
    limit?: number
    search?: string
}

export async function getDiplomas(
  params: GetDiplomasParams = {}
): Promise<GetDiplomasPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetDiplomasResponse>(
      "/api/diplomas",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get diplomas")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      throw new Error("Failed to get diplomas")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get diplomas")
  }
}

export async function getDiplomaById(id: string): Promise<DiplomaApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetDiplomaByIdResponse>(
      `/api/diplomas/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const diploma =
      response.data.diploma ?? response.data.payload?.diploma

    if (!diploma) {
      throw new Error("Diploma not found")
    }

    return diploma
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Diploma not found")
      }

      throw new Error("Failed to get diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get diploma")
  }
}

