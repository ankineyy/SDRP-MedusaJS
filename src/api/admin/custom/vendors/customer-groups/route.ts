import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { CreateVendorCustomerGroupDto, CreateVendorProductTagDto } from "../dto/vendor.dto";
import { createVendorCustomerGroupWorkflow } from "../../../../../workflows/vendor/customer-group/create-vendor-customer-group";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendor_id = req.headers["x-api-key"] as string;
    const { q, skip, take } = req.query as { q?: string; skip?: string; take?: string; };

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    const data = await vendorService.getVendorCustomerGroups(vendor_id, {
        q,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.json(data);
}

export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorCustomerGroupDto>;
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

        const { name, metadata } = req.body;

        const data = await createVendorCustomerGroupWorkflow(req.scope).run({
            input: {
                name,
                metadata,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Customer-group created successfully",
            data: data?.result?.customer_group
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create customer-group",
            error,
        });
    }
}