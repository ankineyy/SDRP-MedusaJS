import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";

export async function GET(
    req: MedusaRequest & {
        vendor_id: string;
    },
    res: MedusaResponse
) {
    const vendor_id = req.vendor_id;

    const { q, skip, take } = req.query as { q?: string; skip?: string; take?: string; };

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    await vendorService.isValidVendor(vendor_id);

    const data = await vendorService.getVendorProductCollection(vendor_id, {
        q,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.send(data);
}