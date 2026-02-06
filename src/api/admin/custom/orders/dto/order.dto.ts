import { z } from "zod";
export const EditDraftOrderDto = z.object({
    action: z.enum(["addItems", "updateItems", "removeItems"]),
    addItems: z.array(z.object({
        variant_id: z.string(),
        quantity: z.number(),
        compare_at_unit_price: z.number().optional(),
        unit_price: z.number().optional(),
        internal_note: z.string().optional(),
        metadata: z.record(z.string(), z.unknown()).optional(),
        title: z.string().optional(),
    })).optional(),
    updateItems: z.array(z.object({
        id: z.string(),
        quantity: z.number(),
        compare_at_unit_price: z.number().optional(),
        unit_price: z.number().optional(),
        internal_note: z.string().optional(),
    })).optional(),
    removeItems: z.array(z.object({
        id: z.string(),
        quantity: z.number().default(0),
    })).optional(),
});

