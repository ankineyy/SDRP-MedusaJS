import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { CreateVendorCustomerGroupDto, CreateVendorProductTagDto } from "../dto/vendor.dto";
import { createVendorCustomerGroupWorkflow } from "../../../../../workflows/vendor/customer-group/create-vendor-customer-group";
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

    const data = await vendorService.getVendorCustomerGroups(vendor_id, {
        q,
        skip,
        take
    });

    res.json(data);
}

export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorCustomerGroupDto>;
        vendor_id: string;
    },
    res: MedusaResponse
) {
    try {
        const vendor_id = req.vendor_id;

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