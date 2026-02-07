// src/workflows/steps/link-goods-receipt-product-variant.ts
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { Modules } from "@medusajs/framework/utils"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"

export type LinkDefinition = Record<string, any> // hoặc type cụ thể của bạn

export const linkGoodsReceiptProductVariantStep = createStep(
  "link-goods-receipt-product-variant",
  async (
    input: {
      goods_receipt_id: string
      product_variant_id: string
    },
    { container }
  ) => {
    const link = container.resolve("link")

 const linkDefinition = {
  [GOODS_RECEIPT_MODULE]: {
    goods_receipt_id: input.goods_receipt_id,   // tên model: goodsReceipt → snake_case: goods_receipt_id
  },
  [Modules.PRODUCT]: {
    product_variant_id: input.product_variant_id, // model: productVariant → product_variant_id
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