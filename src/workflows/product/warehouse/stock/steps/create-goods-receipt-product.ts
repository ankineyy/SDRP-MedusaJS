import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { container } from "@medusajs/framework"
import { GOODS_RECEIPT_MODULE } from "../../../../../modules/goods-receipt"
import GoodsReceiptService from "../../../../../modules/goods-receipt/goods-receipt.service"

export const createGoodsReceiptProductStep = createStep(
    "create-goods-receipt-product",
    async (input: { data: any }, context) => {
        const goodsReceiptService = container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE);

        const result = await goodsReceiptService.create(input.data)
        return new StepResponse(result)
    }
)
