import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { CreateVendorProductTypeDto } from "../dto/vendor.dto";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { createVendorProductTypeWorkflow } from "../../../../../workflows";
import { queryDTO } from "../../../../../utils/query";

export async function GET(
    req: MedusaRequest & {
        vendor_id: string;
        query: z.infer<typeof queryDTO>;
    },
    res: MedusaResponse
) {
    const vendor_id = req.vendor_id;
    const { q, skip, take } = queryDTO.parse(req.query);

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    const data = await vendorService.getVendorProductTypes(vendor_id, { q, skip, take });

    res.json(data);
}

export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorProductTypeDto>;
        vendor_id: string;
    },
    res: MedusaResponse
) {
    try {
        const vendor_id = req.vendor_id;

        const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

        await vendorService.isValidVendor(vendor_id);

        const { value, metadata } = req.body;

        const data = await createVendorProductTypeWorkflow(req.scope).run({
            input: {
                value,
                metadata,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Product-type created successfully",
            data: data?.result?.product_type
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create product-type",
            error,
        });
    }
}