// src/workflows/steps/link-goods-receipt-product-variant.ts
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { VENDOR_MODULE } from "../../../../../modules/vendor"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"

export type LinkDefinition = Record<string, any> // hoặc type cụ thể của bạn

export const linkGoodsReceiptVendorStep = createStep(
  "link-goods-receipt-vendor",
  async (
    input: {
      goods_receipt_id: string | string[]
      vendor_id: string
    },
    { container }
  ) => {
    const link = container.resolve("link")

    // Handle both single and batch input
    const receiptIds = Array.isArray(input.goods_receipt_id) ? input.goods_receipt_id : [input.goods_receipt_id]

    // Create link definitions for all goods receipts with the same vendor
    const linkDefinitions: LinkDefinition[] = receiptIds.map(receiptId => ({
      [GOODS_RECEIPT_MODULE]: {
        goods_receipt_id: receiptId,
      },
      [VENDOR_MODULE]: {
        vendor_id: input.vendor_id,
      },
    }))

    await link.create(linkDefinitions)

    return new StepResponse(linkDefinitions, linkDefinitions) 
  },
  async (linkDefinitions, { container }) => {
    if (!linkDefinitions?.length) return

    const link = container.resolve("link")
    await link.dismiss(linkDefinitions)
  }
)