// src/workflows/steps/link-goods-receipt-product-variant.ts
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { VENDOR_MODULE } from "../../../../../modules/vendor"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"

export type LinkDefinition = Record<string, any> // hoặc type cụ thể của bạn

export const linkGoodsReceiptVendorStep = createStep(
  "link-goods-receipt-vendor",
  async (
    input: {
      goods_receipt_id: string
      vendor_id: string
    },
    { container }
  ) => {
    const link = container.resolve("link")

    const linkDefinition: LinkDefinition = {
      [GOODS_RECEIPT_MODULE]: {
        goods_receipt_id: input.goods_receipt_id,
      },
      [VENDOR_MODULE]: {
        vendor_id: input.vendor_id,
      },
    }

    await link.create([linkDefinition])

    return new StepResponse(linkDefinition, linkDefinition) 
  },
  async (linkDefinition, { container }) => {
    if (!linkDefinition) return

    const link = container.resolve("link")
    await link.dismiss([linkDefinition])
  }
)