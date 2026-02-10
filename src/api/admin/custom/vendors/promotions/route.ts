import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { z } from "@medusajs/framework/zod";
import { queryDTO } from "../../../../../utils/query";
import { PROMOTION_CUSTOM_MODULE } from "../../../../../modules/promotion-custom";
import PromotionCustomService from "../../../../../modules/promotion-custom/promotion-custom.service";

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

export const POST = async (req: MedusaRequest & {
    vendor_id: string;
    body: { order_id: string; };
}, res: MedusaResponse) => {

    const vendorId = req.vendor_id;

    const promotionCustomService = container.resolve<PromotionCustomService>(PROMOTION_CUSTOM_MODULE);

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    const { user } = await vendorService.isValidVendor(vendorId);

    const { order_id } = req.body;

    const data = await promotionCustomService.getAvailablePromotions(vendorId, order_id, user?.id as string, req);

    res.send(data);
};