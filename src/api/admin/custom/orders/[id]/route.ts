import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { EditDraftOrderDto } from "../dto/order.dto";
import { addItemsDraftOrderWorkflow } from "../../../../../workflows/orders/draft/add-items-order";
import { updateItemsDraftOrderWorkflow } from "../../../../../workflows/orders/draft/update-items-order";
import { removeItemsDraftOrderWorkflow } from "../../../../../workflows/orders/draft/remove-items-order";
import { cancelDraftOrderEditWorkflow } from "@medusajs/medusa/core-flows";
export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof EditDraftOrderDto>;
    },
    res: MedusaResponse
) {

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

    await vendorService.isVendorOrder(vendor_id, id);

    const { action } = req.body;

    try {
        switch (action) {
            case "addItems":
                if (!req.body.addItems || req.body.addItems.length === 0) {
                    throw new MedusaError(
                        MedusaErrorTypes.INVALID_DATA,
                        "addItems is required when action is addItems"
                    );
                }
                const addItems = await addItemsDraftOrderWorkflow(req.scope).run({
                    input: {
                        order_id: id,
                        addItems: req.body.addItems,
                        user_id: user.id,
                    },
                });
                res.status(200).json({
                    status: "success",
                    message: "Add items to draft order successfully",
                    data: addItems.result.id
                });
                break;
            case "updateItems":
                if (!req.body.updateItems || req.body.updateItems.length === 0) {
                    throw new MedusaError(
                        MedusaErrorTypes.INVALID_DATA,
                        "updateItems is required when action is updateItems"
                    );
                }
                const updateItems = await updateItemsDraftOrderWorkflow(req.scope).run({
                    input: {
                        order_id: id,
                        updateItems: req.body.updateItems,
                        user_id: user.id,
                    },
                });
                res.status(200).json({
                    status: "success",
                    message: "Update items to draft order successfully",
                    data: updateItems.result.id
                });
                break;
            case "removeItems":
                if (!req.body.removeItems || req.body.removeItems.length === 0) {
                    throw new MedusaError(
                        MedusaErrorTypes.INVALID_DATA,
                        "removeItems is required when action is removeItems"
                    );
                }

                const removeItems = await removeItemsDraftOrderWorkflow(req.scope).run({
                    input: {
                        order_id: id,
                        removeItems: req.body.removeItems,
                        user_id: user.id,
                    },
                });
                res.status(200).json({
                    status: "success",
                    message: "Remove items from draft order successfully",
                    data: removeItems.result.id
                });
                break;
            default:
                throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "Invalid action");
        }
    } catch (error) {
        await cancelDraftOrderEditWorkflow(req.scope).run({
            input: {
                order_id: id,
            },
        });

        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to edit draft order",
            error,
        });
    }
}
