import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { container } from "@medusajs/framework"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"
import GoodsReceiptService from "../../../../../modules/goods-receipt/goods-receipt.service"

export const createGoodsReceiptProductStep = createStep(
    "create-goods-receipt-product",
    async (input: { data: any }, context) => {
        const goodsReceiptService = container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE);

        const result = await goodsReceiptService.create(input.data)
        
        // Return result and ID for compensation
        return new StepResponse(result, result.status === "success" && result.data?.id ? result.data.id : null)
    },
    // Compensation function: rollback by deleting created goods receipt
    async (createdId: string | null, { container }) => {
        if (!createdId) return

        const goodsReceiptService = container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE)
        
        await goodsReceiptService.deleteGoodsReceipts([createdId])
    }
)
