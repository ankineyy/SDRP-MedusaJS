import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"

type RegisterAuthUserInput = {
  email: string
  password: string
}

type RegisterAuthUserOutput = {
  auth_identity_id: string
}

export const registerAuthUserStep = createStep(
  "register-auth-user",
  async (input: RegisterAuthUserInput): Promise<StepResponse<RegisterAuthUserOutput>> => {
      try {
    const backend_url = process.env.MEDUSA_BACKEND_URL
      const response = await fetch(`${backend_url}/auth/user/emailpass/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: input.email,
          password: input.password,
        }),
      })

      if (!response.ok) {
        throw new Error(`Failed to register auth user: ${response.statusText}`)
      }

      const data = await response.json()
      
      // Decode JWT token để lấy auth_identity_id
      // JWT format: header.payload.signature
      const token = data.token
      if (!token) {
        throw new Error("No token returned from auth registration")
      }
      
      const payloadBase64 = token.split('.')[1]
      const payloadJson = Buffer.from(payloadBase64, 'base64').toString('utf-8')
      const payload = JSON.parse(payloadJson)
      
      const authIdentityId = payload.auth_identity_id
      if (!authIdentityId) {
        throw new Error("No auth_identity_id found in token payload")
      }
      
      return new StepResponse(
        {
          auth_identity_id: authIdentityId,
        },
        {
          auth_identity_id: authIdentityId,
        }
      )
    } catch (error) {
      throw new Error(`Error registering auth user: ${error.message}`)
    }
  },
  async (compensateInput) => {
    // Compensation logic nếu cần rollback
    // Có thể gọi API để xóa auth user đã tạo
    console.log("Compensating register auth user step", compensateInput)
  }
)
