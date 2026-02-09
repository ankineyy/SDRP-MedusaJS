import { container } from "@medusajs/framework";
import {
  AuthenticatedMedusaRequest,
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";
import { customUpdateInventoryLevelsWorkflow } from "../../../../../../workflows/product/warehouse/stock/update-stock-quantity";
import { CreateGoodsReceiptSchema } from "./dto/update-stock.dto";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { z } from "zod";
import { GOODS_RECEIPT_MODULE } from "../../../../../../modules/goods-receipt";
import GoodsReceiptService from "../../../../../../modules/goods-receipt/goods-receipt.service";

type CreateGoodsReceiptSchema = z.infer<typeof CreateGoodsReceiptSchema>;

export const POST = async (
  req: MedusaRequest<CreateGoodsReceiptSchema>,
  res: MedusaResponse,
) => {
  const vendor_id = req.headers["x-api-vendor"] as string;
  const { title, type, code, content, summary } = req.validatedBody;

  try {
    const { result } = await customUpdateInventoryLevelsWorkflow(req.scope).run({
      input: {
        data: summary.items,
        vendor_id,
        title,
        type,
        content,
        code,
        summary,
      },
    });
    
    return res.status(200).json({
      status: "success",
      data: {
        goods_receipt_id: result.goods_receipt?.data?.id,
      },
      message: "Create goods receipt completed",
    });
  } catch (error) {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      `Create goods receipt failed: ${error.message}`,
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
  if (data.status === "error") {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      `Get goods receipt failed: ${data.message}`,
    );
  }
  res.send(data);
}
