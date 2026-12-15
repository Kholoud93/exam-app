import "server-only"

import axios from "axios"

// Instance
// API_URL (not NEXT_PUBLIC_API_URL): only the server calls the backend, and a
// plain variable is read when the server starts, while NEXT_PUBLIC_* values
// are frozen into the build and would also be inlined into any client code.
export const axiosInstance = axios.create({
  baseURL: process.env.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})
