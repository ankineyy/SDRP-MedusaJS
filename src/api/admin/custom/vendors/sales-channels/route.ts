import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { CreateVendorSaleChannelDto } from "../dto/vendor.dto";
import { z } from "@medusajs/framework/zod";
import { createVendorSalesChannelWorkflow } from "../../../../../workflows";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {

    const vendor_id = req.headers["x-api-vendor"] as string;
    const { name, skip, take } = req.query as { name?: string; skip?: string; take?: string; };

    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!");
    }

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    await vendorService.isValidVendor(vendor_id);

    const data = await vendorService.getVendorSalesChannels(vendor_id, {
        name,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.send(data);
}


export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorSaleChannelDto>;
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


        const { name, description, is_disabled } = req.body;

        const data = await createVendorSalesChannelWorkflow(req.scope).run({
            input: {
                name,
                description,
                is_disabled,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Sales-channel created successfully",
            data: data?.result?.sales_channel
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create sales-channel",
            error,
        });
    }
}
