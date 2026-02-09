import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { CreateVendorStockLocationDto } from "../dto/vendor.dto";
import { z } from "@medusajs/framework/zod";
import { createVendorStockLocationWorkflow } from "../../../../../workflows/vendor/stock-location/create-vendor-stock-location";

export async function GET(
    req: MedusaRequest & {
        vendor_id: string;
    },
    res: MedusaResponse
) {

    const vendor_id = req.vendor_id;

    const { name, skip, take } = req.query as { name?: string; skip?: string; take?: string; };

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    await vendorService.isValidVendor(vendor_id);

    const data = await vendorService.getVendorStockLocations(vendor_id, {
        name,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.send(data);
}


export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorStockLocationDto>;
        vendor_id: string;
    },
    res: MedusaResponse
) {
    try {
        const vendor_id = req.vendor_id;

        const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

        await vendorService.isValidVendor(vendor_id);


        const { name, address, address_id, metadata } = req.body;

        const data = await createVendorStockLocationWorkflow(req.scope).run({
            input: {
                name,
                address,
                address_id: address_id ?? null,
                metadata: metadata ?? null,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Stock-location created successfully",
            data: data?.result?.stock_location
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create stock-location",
            error,
        });
    }
}
