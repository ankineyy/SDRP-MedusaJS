import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { LinkDefinition } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { VENDOR_MODULE } from "../../../../modules/vendor"

type LinkVendorUserInput = {
  vendor_id: string
  user_id: string
}

export const linkVendorUserStep = createStep(
  "link-vendor-user",
  async (input: LinkVendorUserInput, { container }): Promise<StepResponse<LinkDefinition>> => {
    const link = container.resolve("link")

    const linkDefinition: LinkDefinition = {
      [VENDOR_MODULE]: {
        vendor_id: input.vendor_id,
      },
      [Modules.USER]: {
        user_id: input.user_id,
      },
    }

    await link.create([linkDefinition])

    return new StepResponse(linkDefinition, linkDefinition)
  },
  async (linkDefinition, { container }) => {
    // Compensation: xóa link nếu cần rollback
    if (!linkDefinition) return

    const link = container.resolve("link")
    await link.dismiss([linkDefinition])
  }
)
