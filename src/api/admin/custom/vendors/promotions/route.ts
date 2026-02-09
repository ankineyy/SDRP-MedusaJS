import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { queryDTO } from "../../../../../utils/query";

export const GET = async (req: MedusaRequest & {
    vendor_id: string;
    query: z.infer<typeof queryDTO>;
}, res: MedusaResponse) => {

    const vendorId = req.vendor_id;

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    await vendorService.isValidVendor(vendorId);

    const { q, skip, take } = queryDTO.parse(req.query);

    const data = await vendorService.getVendorPromotions(vendorId, { skip, take, q });

    res.send(data);
};