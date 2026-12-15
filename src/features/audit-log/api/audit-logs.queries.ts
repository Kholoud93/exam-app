import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  AuditAction,
  AuditCategory,
  AuditLogApi,
  GetAuditLogByIdResponse,
  GetAuditLogsPayload,
  GetAuditLogsResponse,
} from "../types/audit-log.types"

// Types
// Query params of GET /api/admin/audit-logs (see the backend's Swagger docs).
export type GetAuditLogsParams = {
  page?: number
  limit?: number
  search?: string
  category?: AuditCategory
  action?: AuditAction
  sortBy?: "action" | "user" | "entity" | "createdAt"
  sortOrder?: "asc" | "desc"
}

// Not wrapped in "use cache": every admin mutation adds an entry, and an audit
// log is only useful when it is current.

// API
export async function getAuditLogs(
  params: GetAuditLogsParams = {}
): Promise<GetAuditLogsPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetAuditLogsResponse>(
      "/api/admin/audit-logs",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get audit logs")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 403) {
        throw new Error("Admin access required")
      }

      throw new Error("Failed to get audit logs")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get audit logs")
  }
}

// Returns null when the entry does not exist, so the page can call notFound()
// without comparing error messages.
export const getAuditLogById = cache(
  async (id: string): Promise<AuditLogApi | null> => {
    try {
      const token = await getAccessToken()
      const response = await axiosInstance.get<GetAuditLogByIdResponse>(
        `/api/admin/audit-logs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      return response.data.payload?.auditLog ?? null
    } catch (error) {
      if (isAxiosError(error)) {
        const status = error.response?.status

        if (status === 401) {
          throw new Error("Unauthorized")
        }

        if (status === 403) {
          throw new Error("Admin access required")
        }

        if (status === 404) {
          return null
        }

        throw new Error("Failed to get audit log")
      }

      if (error instanceof Error) {
        throw error
      }

      throw new Error("Failed to get audit log")
    }
  }
)
