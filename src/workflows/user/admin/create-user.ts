import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { createUsersWorkflow, setAuthAppMetadataStep } from "@medusajs/medusa/core-flows"
import { registerAuthUserStep } from "./steps/register-auth-user"
import { linkVendorUserStep } from "./steps/link-vendor-user"

type WorkflowInput = {
  email: string
  password: string
  first_name?: string
  last_name?: string,
  vendor_id: string
}

export const createUserWorkflow = createWorkflow(
  "create-user",
  (input: WorkflowInput) => {
    // Step 1: Đăng ký auth user và lấy auth_identity_id
    const authRegistration = registerAuthUserStep({
      email: input.email,
      password: input.password,
    })

    // Step 2: Tạo user trong Medusa
    const users = createUsersWorkflow.runAsStep({
      input: {
        users: [
          {
            email: input.email,
            first_name: input.first_name,
            last_name: input.last_name,
          },
        ],
      },
    })

    // Step 3: Liên kết auth identity với user
    const authUserInput = transform({ authRegistration, users }, ({ authRegistration, users }) => {
      const createdUser = users[0]
      return {
        authIdentityId: authRegistration.auth_identity_id,
        actorType: "user",
        value: createdUser.id,
      }
    })
      
    setAuthAppMetadataStep(authUserInput)

    // Step 4: Tạo link giữa vendor và user
    const vendorUserLinkInput = transform({ input, users }, ({ input, users }) => {
        const createdUser = users[0]
      return {
        vendor_id: input.vendor_id,
        user_id: createdUser.id,
      }
    })

    linkVendorUserStep(vendorUserLinkInput)

    return new WorkflowResponse({
      user: users[0],
      auth_identity_id: authRegistration.auth_identity_id,
    })
  }
)