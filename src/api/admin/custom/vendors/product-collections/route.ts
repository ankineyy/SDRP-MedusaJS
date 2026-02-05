import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";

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

    const data = await vendorService.getVendorProductCollection(vendor_id, {
        name,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.send(data);
}
