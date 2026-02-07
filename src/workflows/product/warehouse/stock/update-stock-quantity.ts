// src/workflows/custom-update-inventory-levels.ts
import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { updateInventoryLevelsWorkflow } from "@medusajs/medusa/core-flows"
import { linkGoodsReceiptProductVariantStep } from "./steps/link-goods-receipt-product-variant"
import { linkGoodsReceiptVendorStep } from "./steps/link-goods-receipt-vendor"
import { createGoodsReceiptProductStep } from "./steps/create-goods-receipt-product"
import { GoodsReceiptType } from "../../../../enums/model.enum"

type customUpdateInventoryLevelsWorkflowInput = {
  data: {
    variant_id: string
    inventory_level_id: string
    inventory_item_id: string
    location_id: string
    stocked_quantity: number
    incoming_quantity?: number
    vendor_id: string
  }
}
export const customUpdateInventoryLevelsWorkflow = createWorkflow(
  "custom-update-stock-quantity",
  (input: customUpdateInventoryLevelsWorkflowInput
  ) => {
    const step1 = updateInventoryLevelsWorkflow.runAsStep({
      input: {
        updates: [
      {
        id: input.data.inventory_level_id as any,
        inventory_item_id: input.data.inventory_item_id as any,
        location_id: input.data.location_id as any,
        stocked_quantity: input.data.stocked_quantity as any,
      }
    ],
      },
    })
    const step2 = createGoodsReceiptProductStep({
      data: {
        title: "Phiếu nhập kho",
        type: GoodsReceiptType.OUTGOING,
        content: {},
        created_by: input.data.vendor_id as any,
        variant_id: input.data.variant_id as any,
        metadata: {},
        vendor_id: input.data.vendor_id as any,
      },
    })
    if (!step2) {
      return new WorkflowResponse({
        inventory_levels: step1,
        goods_receipt: null,
      })
    }
     linkGoodsReceiptProductVariantStep({
      goods_receipt_id: step2.data.id as any,
      product_variant_id: input.data.variant_id as any,
    })

     linkGoodsReceiptVendorStep({
      goods_receipt_id: step2.data.id as any,
      vendor_id: input.data.vendor_id as any,
    })

    
    return new WorkflowResponse({
      inventory_levels: step1,
      goods_receipt: step2,
    })
  }
)