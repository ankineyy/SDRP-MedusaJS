import { z } from "@medusajs/framework/zod"

export const UpdateStockSchema = z.object({
    inventory_level_id: z.string(),
    inventory_item_id: z.string(),
    variant_id: z.string(),
    location_id: z.string(),
    stocked_quantity: z.number(),
    incoming_quantity: z.number().optional(),
})

export type UpdateStockBody = z.infer<typeof UpdateStockSchema>

// Batch update schema with validation constraints
export const BatchUpdateStockSchema = z.object({
    items: z.array(UpdateStockSchema)
        .min(1, "Batch must contain at least 1 item")
        .max(50, "Batch cannot exceed 50 items")
})

export type BatchUpdateStockBody = z.infer<typeof BatchUpdateStockSchema>