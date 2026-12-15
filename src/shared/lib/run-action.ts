import "server-only"

import { unstable_rethrow } from "next/navigation"

import { ActionError, type ActionResult } from "@/shared/lib/action-result"

const UNEXPECTED_ERROR = "Something went wrong"

// Runs the body of a Server Action and returns its outcome as an ActionResult.
export async function runAction<T>(
  run: () => Promise<T>
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await run() }
  } catch (error) {
    // redirect(), notFound() and other Next.js control-flow errors must keep
    // propagating, or they would stop working inside actions.
    unstable_rethrow(error)

    if (error instanceof ActionError) {
      return { ok: false, error: error.message }
    }

    console.error(error)

    return { ok: false, error: UNEXPECTED_ERROR }
  }
}
