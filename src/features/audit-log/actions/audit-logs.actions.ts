"use server"

import { revalidatePath } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  ClearAuditLogsResponse,
  DeleteAuditLogResponse,
} from "../types/audit-log.types"

// Helpers
// The audit log pages are not cached with "use cache", so there is no tag to
// update. revalidatePath clears the client router cache for the list and the
// detail pages, so Back does not show an entry that no longer exists.
function refreshAuditLogPages() {
  revalidatePath("/audit-log", "layout")
}

function toAuditLogError(error: unknown, fallback: string): Error {
  if (isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401) {
      return new ActionError("Unauthorized")
    }

    if (status === 403) {
      return new ActionError("Admin access required")
    }

    if (status === 404) {
      return new ActionError("Audit log entry not found")
    }

    return new ActionError(fallback)
  }

  return error instanceof Error ? error : new ActionError(fallback)
}

// API
async function deleteAuditLogOrThrow(id: string): Promise<void> {
  try {
    const token = await getAccessToken()
    await axiosInstance.delete<DeleteAuditLogResponse>(
      `/api/admin/audit-logs/${encodeURIComponent(id)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    refreshAuditLogPages()
  } catch (error) {
    throw toAuditLogError(error, "Failed to delete audit log entry")
  }
}

async function clearAuditLogsOrThrow(): Promise<number> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.delete<ClearAuditLogsResponse>(
      "/api/admin/audit-logs",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    refreshAuditLogPages()

    return response.data.payload?.deletedCount ?? 0
  } catch (error) {
    throw toAuditLogError(error, "Failed to clear audit logs")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function deleteAuditLog(id: string) {
  return runAction(() => deleteAuditLogOrThrow(id))
}

export async function clearAuditLogs() {
  return runAction(() => clearAuditLogsOrThrow())
}
