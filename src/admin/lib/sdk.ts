// src/admin/lib/sdk.ts
import Medusa from "@medusajs/js-sdk"

// @ts-ignore - import.meta.env is injected by Vite at build time
const BACKEND_URL = import.meta.env?.VITE_BACKEND_URL || "/"
// @ts-ignore - import.meta.env is injected by Vite at build time  
const IS_DEV = import.meta.env?.DEV || false

export const sdk = new Medusa({
  baseUrl: BACKEND_URL,
  debug: IS_DEV,
  auth: {
    type: "session",
  },
})