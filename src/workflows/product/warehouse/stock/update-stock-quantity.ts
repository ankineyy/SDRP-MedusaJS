import {
  createWorkflow,
  WorkflowResponse,
  transform,
} from "@medusajs/framework/workflows-sdk";
import { updateInventoryLevelsWorkflow } from "@medusajs/medusa/core-flows";

import { linkGoodsReceiptProductVariantStep } from "./steps/link-goods-receipt-product-variant";
import { linkGoodsReceiptVendorStep } from "./steps/link-goods-receipt-vendor";
import { createGoodsReceiptProductStep } from "./steps/create-goods-receipt-product";
import { GoodsReceiptType } from "../../../../enums/model.enum";

type StockUpdateItem = {
  variant_id: string;
  inventory_level_id: string;
  inventory_item_id: string;
  location_id: string;
  stocked_quantity: number;
  incoming_quantity?: number;
};

type CustomUpdateInventoryLevelsWorkflowInput = {
  data: StockUpdateItem[];
  vendor_id: string;
  title: string;
  type: GoodsReceiptType;
  content: any;
  code: any;
};

export const customUpdateInventoryLevelsWorkflow = createWorkflow(
  "custom-update-stock-quantity",
  (input: CustomUpdateInventoryLevelsWorkflowInput) => {
    // Build updates using `transform`
    const inventoryUpdates = transform({ input }, ({ input }) =>
      input.data.map((item) => ({
        inventory_item_id: item.inventory_item_id,
        location_id: item.location_id,
        stocked_quantity: item.stocked_quantity,
      })),
    );

    const inventoryLevelsResult = updateInventoryLevelsWorkflow.runAsStep({
      input: {
        updates: inventoryUpdates,
      },
    }); // returns InventoryLevelDTO[] [[update levels wf](https://docs.medusajs.com/resources/references/medusa-workflows/updateInventoryLevelsWorkflow#updateinventorylevelsworkflow---medusa-core-workflows-reference)]

    const goodsReceiptResult = createGoodsReceiptProductStep({
      data: {
        title: input.title,
        type: input.type,
        content: input.content,
        created_by: input.vendor_id,
        variant_id: "1",
        metadata: {},
        vendor_id: input.vendor_id,
      },
    });

    const goodsReceiptId = goodsReceiptResult.data.id;

    const variantIds = transform({ input }, ({ input }) =>
      input.data.map((item) => item.variant_id),
    );

    linkGoodsReceiptProductVariantStep({
      goods_receipt_id: goodsReceiptId,
      product_variant_id: variantIds,
    });

    linkGoodsReceiptVendorStep({
      goods_receipt_id: goodsReceiptId,
      vendor_id: input.vendor_id,
    });

    return new WorkflowResponse({
      inventory_levels: inventoryLevelsResult,
      goods_receipt: goodsReceiptResult,
      total: input.data.length,
    });
  },
);
