import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { CreateVendorProductTagDto } from "../dto/vendor.dto";
import { createVendorProductTagWorkflow } from "../../../../../workflows";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendor_id = req.headers["x-api-key"] as string;
    const { name, skip, take } = req.query as { name?: string; skip?: string; take?: string; };

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    const data = await vendorService.getVendorProductTags(vendor_id, {
        name,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.json(data);
}

export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorProductTagDto>;
    },
    res: MedusaResponse
) {
    try {
        const vendor_id = req.headers["x-api-vendor"] as string;

        if (!vendor_id) {
            throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!");
        }

        const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

        await vendorService.isValidVendor(vendor_id);

        const { value } = req.body;

        const data = await createVendorProductTagWorkflow(req.scope).run({
            input: {
                value,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Product-tag created successfully",
            data: data?.result?.product_tag
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create product-tag",
            error,
        });
    }
}