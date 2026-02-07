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