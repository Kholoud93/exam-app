// Server Actions return their outcome instead of throwing it. In production,
// Next.js hides the message of an error thrown from a Server Action (the
// browser only gets "Minified React error #441"), so a thrown
// "Invalid username or password" would never reach the user.
//
// Used on both sides: the actions build an ActionResult with runAction
// (shared/lib/run-action.ts), and the components read it with unwrap.

// Types
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string }

// Errors
// An error whose message is written for the user. runAction sends only these
// messages to the browser; any other error becomes "Something went wrong", so
// internal details (a stack, a backend URL) never leak.
export class ActionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ActionError"
  }
}

// Client helper
// Turns a failed result back into a thrown Error, so a component can keep its
// try/catch: `const user = unwrap(await login(values))`.
export function unwrap<T>(result: ActionResult<T>): T {
  if (!result.ok) {
    throw new Error(result.error)
  }

  return result.data
}
