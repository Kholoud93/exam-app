import "server-only"

import axios from "axios"

// Config
// API_URL (not NEXT_PUBLIC_API_URL): only the server calls the backend, and a
// plain variable is read when the server starts, while NEXT_PUBLIC_* values
// are frozen into the build and would also be inlined into any client code.
// process.env types it as string | undefined, so fail loudly here instead of
// letting every request go to a relative URL.
const apiUrl = process.env.API_URL

if (!apiUrl) {
  throw new Error(
    "API_URL is not set. Add it to .env.local (see .env.example) or to the host's environment settings."
  )
}

// Instance
export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
})
