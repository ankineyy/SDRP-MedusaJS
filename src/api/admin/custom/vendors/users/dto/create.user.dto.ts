import { z } from "@medusajs/framework/zod"

export const CreateUserSchema = z.object({
  email: z.string(),
  password: z.string(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
})