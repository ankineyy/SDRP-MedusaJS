import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendor_id = req.headers["x-api-key"] as string
    const { query, skip, take } = req.query as { query?: string; skip?: string; take?: string }

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE)

    const data = await vendorService.getVendorProductOrders(vendor_id, {
        query,
        skip: skip ? parseInt(skip) : undefined,
        take: take ? parseInt(take) : undefined
    });

    res.json(data);
}
