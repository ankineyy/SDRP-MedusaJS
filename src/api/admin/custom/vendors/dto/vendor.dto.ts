import { z } from "zod";
export const CreateVendorSaleChannelDto = z.object({
    name: z.string(),
    description: z.string().nullable(),
    is_disabled: z.boolean().default(true)
});

export const CreateVendorStockLocationDto = z.object({
    name: z.string(),
    address: z.object({
        address_1: z.string(),
        address_2: z.string().optional().nullable(),
        country_code: z.string(),
        city: z.string().optional().nullable(),
        phone: z.string().optional().nullable(),
        province: z.string().optional().nullable(),
        postal_code: z.string().optional().nullable(),
        metadata: z.object({}).optional()
    }),
    address_id: z.string().optional().nullable(),
    metadata: z.object({}).optional()
});