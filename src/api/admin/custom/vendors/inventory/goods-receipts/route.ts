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
import { GoodsReceiptType } from "../../../../../../enums/model.enum";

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
    container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE)
  const vendor_id = req.headers["x-api-vendor"] as string

  let clientFilters: any = {}
  if (req.query.filters) {
    try {
      clientFilters = JSON.parse(req.query.filters as string)
    } catch (e) {
      clientFilters = {}
    }
  }

  const filters = {
    vendor_id,
    ...clientFilters,
  }
  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 10

  const data = await vendorService.getListGoodsReceipt({
    skip: (page - 1) * limit,
    take: limit,
    q: req.query.q ? String(req.query.q) : undefined,
    filters,
  })

  if (data.status === "error") {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      `Get goods receipt failed: ${data.message}`
    )
  }

  res.send(data)
}