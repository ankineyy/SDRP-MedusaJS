import { z } from "@medusajs/framework/zod";
import { GoodsReceiptType } from "../../../../../../../enums/model.enum";
export const UpdateStockSchema = z.object({
  inventory_level_id: z.string(),
  inventory_item_id: z.string(),
  variant_id: z.string(),
  location_id: z.string(),
  stocked_quantity: z.number(),
  incoming_quantity: z.number().optional(),
});

export type UpdateStockBody = z.infer<typeof UpdateStockSchema>;

export const SummaryItemSchema = z.object({
  inventory_level_id: z.string(),
  inventory_item_id: z.string(),
  location_id: z.string(),
  variant_id: z.string(),
  quantity: z.number(),
  price: z.number(),
});

export const SummarySchema = z.object({
  total: z.number(),
  items: z.array(SummaryItemSchema),
});

// Batch update schema with validation constraints
export const CreateGoodsReceiptSchema = z.object({
  title: z.string(),
  content: z.string().optional(),
  code: z.string().optional(),
  type: z.nativeEnum(GoodsReceiptType),
  summary: SummarySchema,
  provider_id: z.string().optional(),
});
