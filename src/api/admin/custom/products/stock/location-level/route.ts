import { container } from "@medusajs/framework";
import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { customUpdateInventoryLevelsWorkflow } from "../../../../../../workflows/product/warehouse/stock/update-stock-quantity";
import { UpdateStockSchema } from "./dto/update-stock.dto";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";
import { config } from "../../../../../../admin/routes/vendors/[vendorId]/page";

type UpdateStockBody = z.infer<typeof UpdateStockSchema>

export const POST = async (
  req: AuthenticatedMedusaRequest<UpdateStockBody>,
  res: MedusaResponse
) => {
    const vendor_id = req.headers["x-api-vendor"] as string
    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!")
    }
    const { inventory_level_id, inventory_item_id, location_id, stocked_quantity, variant_id } = req.body
    const { result } = await customUpdateInventoryLevelsWorkflow(req.scope).run({
        input: {
            data: {
                inventory_level_id,
                inventory_item_id,
                location_id,
                stocked_quantity,
                vendor_id,
                variant_id,
            },
        },
    })
    return res.status(200).json({ status: "success", data: result, message: "Update stock quantity successfully" })
}


