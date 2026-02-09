import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { GOODS_RECEIPT_MODULE } from "../../../../../../../modules/goods-receipt";
import GoodsReceiptService from "../../../../../../../modules/goods-receipt/goods-receipt.service";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const goodsReceiptService =
    container.resolve<GoodsReceiptService>(GOODS_RECEIPT_MODULE);
  const data = await goodsReceiptService.getOneGoodsReceipt(req.params.id);
  if (data.status === "error") {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      `Get goods receipt failed: ${data.message}`,
    );
  }
  return res.send(data);
}