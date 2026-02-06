import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { ContainerRegistrationKeys, MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";
import { EditDraftOrderDto } from "../dto/order.dto";
import { editDraftOrderWorkflow } from "../../../../../workflows";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";

export async function PATCH(
    req: MedusaRequest & {
        body: z.infer<typeof EditDraftOrderDto>;
    },
    res: MedusaResponse
) {



    try {
        const { id } = req.params;

        if (!id) {
            throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "Order ID is required!");
        }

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

        const data = await editDraftOrderWorkflow(req.scope).run({
            input: {
                order_id: id,
                user_id: user.id,
                ...req.body,
            },
        });

        res.status(200).json({
            status: "success",
            message: "Edit draft order successfully",
            data: data?.result
        });
    } catch (error) {
        console.log({ error });

        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to edit draft order",
            error,
        });
    }
}
