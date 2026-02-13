import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { queryDTO } from "../../../../../utils/query";
import { z } from "@medusajs/framework/zod";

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

    const data = await vendorService.getVendorProductOrders(vendor_id, {
        q,
        skip,
        take
    });

    res.json(data);
}
