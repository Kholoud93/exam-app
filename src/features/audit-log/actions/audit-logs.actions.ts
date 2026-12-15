"use server"

import { revalidatePath } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  ClearAuditLogsResponse,
  DeleteAuditLogResponse,
} from "../types/audit-log.types"

// Types
// Errors thrown from a Server Action lose their message in production (the
// client only gets a generic React error), so these actions return the
// message instead of throwing it.
export type AuditLogActionResult = { ok: true } | { ok: false; error: string }

// Helpers
// The audit log pages are not cached with "use cache", so there is no tag to
// update. revalidatePath clears the client router cache for the list and the
// detail pages, so Back does not show an entry that no longer exists.
function refreshAuditLogPages() {
  revalidatePath("/audit-log", "layout")
}

function toErrorResult(error: unknown, fallback: string): AuditLogActionResult {
  if (isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401) {
      return { ok: false, error: "Unauthorized" }
    }

    if (status === 403) {
      return { ok: false, error: "Admin access required" }
    }

    if (status === 404) {
      return { ok: false, error: "Audit log entry not found" }
    }

    return { ok: false, error: fallback }
  }

  return {
    ok: false,
    error: error instanceof Error ? error.message : fallback,
  }
}

// API
export async function deleteAuditLog(
  id: string
): Promise<AuditLogActionResult> {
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

    return { ok: true }
  } catch (error) {
    return toErrorResult(error, "Failed to delete audit log entry")
  }
}

export async function clearAuditLogs(): Promise<AuditLogActionResult> {
  try {
    const token = await getAccessToken()
    await axiosInstance.delete<ClearAuditLogsResponse>(
      "/api/admin/audit-logs",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    refreshAuditLogPages()

    return { ok: true }
  } catch (error) {
    return toErrorResult(error, "Failed to clear audit logs")
  }
}
