import { z } from "zod";
export const EditDraftOrderDto = z.object({
    addItems: z.array(z.object({
        variant_id: z.string(),
        quantity: z.number(),
        compare_at_unit_price: z.number().optional(),
        unit_price: z.number().optional(),
        internal_note: z.string().optional(),
        metadata: z.record(z.string(), z.unknown()).optional(),
        title: z.string().optional(),
    })),
    updateItems: z.array(z.object({
        id: z.string(),
        quantity: z.number(),
        compare_at_unit_price: z.number().optional(),
        unit_price: z.number().optional(),
        internal_note: z.string().optional(),
    })),

    removeItems: z.array(z.object({
        id: z.string(),
        quantity: z.number().default(0),
    })),
});
