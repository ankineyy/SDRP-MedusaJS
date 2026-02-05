import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "@medusajs/framework/zod"
import { createUserWorkflow } from "../../../../../workflows/user/admin/create-user"
import { CreateUserSchema } from "./dto/create.user.dto"
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils"

type CreateUserBody = z.infer<typeof CreateUserSchema>

export const POST = async (
  req: AuthenticatedMedusaRequest<CreateUserBody>,
  res: MedusaResponse
) => {
  const vendor_id = req.headers["x-api-vendor"] as string
  if (!vendor_id) {
    throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!")
  }

  const { email, password, first_name, last_name } = req.body
  const { result } = await createUserWorkflow(req.scope).run({
    input: {
      email,
      password,
      first_name,
      last_name,
      vendor_id
    },
  })

  return res.status(200).json({ status: "success", data: result, message: "User created successfully" })
}