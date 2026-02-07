import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError, MedusaErrorTypes, Modules } from "@medusajs/framework/utils";
import { container } from "@medusajs/framework";
import VendorService from "../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../modules/vendor";
import { sdk } from "../../../../utils/sdk";
import { ORDER_CUSTOM_MODULE } from "../../../../modules/order-custom";
import OrderCustomService from "../../../../modules/order-custom/order-custom.service";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendor_id = req.headers["x-api-vendor"] as string;

    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!");
    }

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    const { user } = await vendorService.isValidVendor(vendor_id);

    if (!user) {
        throw new MedusaError(
            MedusaErrorTypes.NOT_ALLOWED,
            "User not found"
        );
    }

    const { sales_channel_id, offset = 0, limit = 10 } = req.query as any;

    const orderCustomService = container.resolve<OrderCustomService>(ORDER_CUSTOM_MODULE);

    try {
        const { data, count, limit: take, offset: skip } = await orderCustomService.getListOrder(sales_channel_id, offset, limit);
        res.status(200).json({
            status: "success",
            message: "Get list order successfully",
            data: {
                data,
                pagination: {
                    count,
                    limit: take,
                    offset: skip,
                }
            },
        });
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to edit draft order",
            error,
        });
    }
}