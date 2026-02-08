import { container } from "@medusajs/framework";
import {
  AuthenticatedMedusaRequest,
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";
import { customUpdateInventoryLevelsWorkflow } from "../../../../../../workflows/product/warehouse/stock/update-stock-quantity";
import { BatchUpdateStockSchema } from "./dto/update-stock.dto";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";
import { GOODS_RECEIPT_MODULE } from "../../../../../../modules/goods-receipt";
import GoodsReceiptService from "../../../../../../modules/goods-receipt/goods-receipt.service";

type BatchUpdateStockSchema = z.infer<typeof BatchUpdateStockSchema>;

export const POST = async (
  req: MedusaRequest<BatchUpdateStockSchema>,
  res: MedusaResponse,
) => {
  const vendor_id = req.headers["x-api-vendor"] as string;
  const { items, title, type, code, content } = req.validatedBody;

  try {
    const { result } = await customUpdateInventoryLevelsWorkflow(req.scope).run(
      {
        input: {
          data: items,
          vendor_id,
          title,
          type,
          content,
          code,
        },
      },
    );

    // Calculate success/failed counts
    // Since it's all-or-nothing transaction now:
    const total = items.length;
    const successCount = result.goods_receipt?.status === "success" ? total : 0;
    const failedCount = total - successCount;

    return res.status(200).json({
      status: "success",
      data: {
        total,
        success: successCount,
        failed: failedCount,
        goods_receipt_id: result.goods_receipt?.data?.id, // Optional: return the created receipt ID
      },
      message: "Batch stock update completed successfully",
    });
  } catch (error) {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      `Batch stock update failed: ${error.message}`,
    );
  }
};

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const vendorService =
    container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE);
  const vendor_id = req.headers["x-api-vendor"] as string;

  const data = await vendorService.getListGoodsReceipt({
    skip: 0,
    take: 10,
    ...((req.query.page || req.query.limit) && {
      take: Number(req.query.limit) || 10,
      skip:
        ((Number(req.query.page) || 1) - 1) * (Number(req.query.limit) || 10),
    }),
    q: req.query.q ? String(req.query.q) : undefined,
    filters: {
      vendor_id: vendor_id,
    },
  });

  res.send(data);
}
