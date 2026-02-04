import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendor_id = req.headers["x-api-key"] as string

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE)

    const data = await vendorService.getVendorProductCollection(vendor_id);

    res.json({
        data
    });
}
