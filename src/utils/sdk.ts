import Medusa from "@medusajs/js-sdk";

export const sdk = new Medusa({
    baseUrl: process.env.MEDUSA_BACKEND_URL || "/",
    apiKey: process.env.MEDUSA_API_KEY,
});