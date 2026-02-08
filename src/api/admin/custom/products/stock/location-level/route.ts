import { container } from "@medusajs/framework";
import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { customUpdateInventoryLevelsWorkflow } from "../../../../../../workflows/product/warehouse/stock/update-stock-quantity";
import { BatchUpdateStockSchema } from "./dto/update-stock.dto";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";

type BatchUpdateStockBody = z.infer<typeof BatchUpdateStockSchema>

export const POST = async (
  req: AuthenticatedMedusaRequest<BatchUpdateStockBody>,
  res: MedusaResponse
) => {
    const vendor_id = req.headers["x-api-vendor"] as string
    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!")
    }

    const { items } = req.body
    
    try {
        const { result } = await customUpdateInventoryLevelsWorkflow(req.scope).run({
            input: {
                data: items,
                vendor_id,
            },
        })

        // Calculate success/failed counts
        // Since it's all-or-nothing transaction now:
        const total = items.length
        const successCount = result.goods_receipt?.status === "success" ? total : 0
        const failedCount = total - successCount

        return res.status(200).json({ 
            status: "success", 
            data: {
                total,
                success: successCount,
                failed: failedCount,
                goods_receipt_id: result.goods_receipt?.data?.id // Optional: return the created receipt ID
            },
            message: "Batch stock update completed successfully" 
        })
    } catch (error) {
        throw new MedusaError(
            MedusaErrorTypes.INVALID_DATA, 
            `Batch stock update failed: ${error.message}`
        )
    }
}


