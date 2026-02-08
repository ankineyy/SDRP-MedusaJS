// src/workflows/steps/link-goods-receipt-product-variant.ts
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { Modules } from "@medusajs/framework/utils"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"

export type LinkDefinition = Record<string, any> // hoặc type cụ thể của bạn

export const linkGoodsReceiptProductVariantStep = createStep(
  "link-goods-receipt-product-variant",
  async (
    input: {
      goods_receipt_id: string | string[]
      product_variant_id: string | string[]
    },
    { container }
  ) => {
    const link = container.resolve("link")

    // Handle both single and batch input
    const receiptIds = Array.isArray(input.goods_receipt_id) ? input.goods_receipt_id : [input.goods_receipt_id]
    const variantIds = Array.isArray(input.product_variant_id) ? input.product_variant_id : [input.product_variant_id]

    let linkDefinitions: any[] = []

    if (receiptIds.length === 1 && variantIds.length > 1) {
       // Case: 1 Receipt -> Many Variants (Batch update case)
       const receiptId = receiptIds[0]
       linkDefinitions = variantIds.map(variantId => ({
          [GOODS_RECEIPT_MODULE]: { goods_receipt_id: receiptId },
          [Modules.PRODUCT]: { product_variant_id: variantId },
       }))
    } else {
       // Case: 1-1 or N-N (Direct mapping)
        linkDefinitions = receiptIds.map((receiptId, index) => ({
          [GOODS_RECEIPT_MODULE]: {
            goods_receipt_id: receiptId,
          },
          [Modules.PRODUCT]: {
            product_variant_id: variantIds[index] || variantIds[0],
          },
        }))
    }

    await link.create(linkDefinitions)

    return new StepResponse(linkDefinitions, linkDefinitions)
  },
  async (linkDefinitions, { container }) => {
    if (!linkDefinitions?.length) return

    const link = container.resolve("link")
    await link.dismiss(linkDefinitions)
  }
)