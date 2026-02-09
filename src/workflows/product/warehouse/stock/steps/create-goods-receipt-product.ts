import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"
import GoodsReceiptService from "../../../../../modules/goods-receipt/goods-receipt.service"

export const createGoodsReceiptProductStep = createStep(
  "create-goods-receipt-product",
  async (input: { data: any }, { container }) => {
    const goodsReceiptService = container.resolve<GoodsReceiptService>(
      GOODS_RECEIPT_MODULE
    )

    const result = await goodsReceiptService.create(input.data)

    if (result.status === "error") {
      return StepResponse.permanentFailure(
        result.message || "Failed to create goods receipt",
        null
      )
    }

    return new StepResponse(
      result,
      result.data?.id ?? null
    )
  },
  async (createdId: string | null, { container }) => {
    if (!createdId) return

    const goodsReceiptService = container.resolve<GoodsReceiptService>(
      GOODS_RECEIPT_MODULE
    )

    await goodsReceiptService.deleteGoodsReceipts([createdId])
  }
)