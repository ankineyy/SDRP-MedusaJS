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

export const CreateVendorProductCategoriesDto = z.object({
    name: z.string(),
    description: z.string().optional().default(""),
    handle: z.string().optional(),
    is_active: z.boolean().default(true),
    is_internal: z.boolean().default(false),
    parent_category_id: z.string().nullable(),
    rank: z.number().default(0),
    metadata: z.object({}).default({})
});

export const CreateVendorProductTagDto = z.object({
    value: z.string(),
});

export const CreateVendorProductTypeDto = z.object({
    value: z.string(),
    metadata: z.object({}).default({})
});

export const CreateVendorCustomerGroupDto = z.object({
    name: z.string(),
    metadata: z.object({}).default({})
});

export const VendorQueryDto = z.object({
    skip: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(0),
    take: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(10),
    q: z.string().optional()
});